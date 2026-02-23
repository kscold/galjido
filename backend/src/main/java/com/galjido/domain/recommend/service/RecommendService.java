package com.galjido.domain.recommend.service;

import java.io.IOException;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.galjido.domain.recommend.dto.RecommendDto;
import com.galjido.domain.taste.entity.TasteProfile;
import com.galjido.domain.taste.service.TasteProfileService;
import com.galjido.domain.visit.repository.VisitRepository;
import com.galjido.infra.kakaomap.KakaoMapService;
import com.galjido.infra.openai.OpenAiService;
import com.galjido.infra.weather.WeatherService;

import lombok.RequiredArgsConstructor;

@Service
@Transactional(readOnly = true)
@RequiredArgsConstructor
public class RecommendService {

	private final VisitRepository visitRepository;
	private final TasteProfileService tasteProfileService;
	private final OpenAiService openAiService;
	private final KakaoMapService kakaoMapService;
	private final WeatherService weatherService;
	private final ObjectMapper objectMapper;

	/**
	 * AI 맞춤 추천
	 */
	public RecommendDto.RecommendResponse getRecommendations(Long userId, RecommendDto.RecommendRequest request)
			throws IOException {
		// 1. 사용자 취향 프로필 조회
		TasteProfile tasteProfile = tasteProfileService.getOrCreateTasteProfile(userId);
		String tasteProfileJson = buildTasteProfileJson(tasteProfile);

		// 2. 방문한 장소 목록 조회 (제외용)
		List<String> visitedPlaces = visitRepository.findVisitedPlaceNamesByUserId(userId);

		// 3. 카카오맵에서 후보 장소 검색
		List<Map<String, Object>> candidates = kakaoMapService.searchNearbyPlaces(request.latitude(),
				request.longitude(), 3); // 반경 3km

		// 4. 후보에서 방문한 장소 제외
		List<Map<String, Object>> filteredCandidates = candidates.stream()
				.filter(place -> !visitedPlaces.contains(place.get("placeName"))).toList();

		// 5. OpenAI로 최종 추천 생성 (취향 프로필 포함)
		String aiResponse = openAiService.generateRecommendation(tasteProfileJson, visitedPlaces, filteredCandidates,
				request.companion(), request.mood(), request.budgetMax(),
				getCurrentWeather(request.latitude(), request.longitude()), getCurrentTimeOfDay());

		// 6. AI 응답 파싱 (카카오맵 후보와 매칭)
		return parseAiRecommendation(aiResponse, filteredCandidates, request.latitude(), request.longitude());
	}

	/**
	 * 그룹 추천
	 */
	public RecommendDto.RecommendResponse getGroupRecommendations(RecommendDto.GroupRecommendRequest request)
			throws IOException {
		// 모든 사용자의 방문 장소 합산
		List<String> allVisitedPlaces = visitRepository.findVisitedPlaceNamesByUserIds(request.userIds());

		// 후보 검색
		List<Map<String, Object>> candidates = kakaoMapService.searchNearbyPlaces(request.latitude(),
				request.longitude(), 3);

		// 필터링
		List<Map<String, Object>> filteredCandidates = candidates.stream()
				.filter(place -> !allVisitedPlaces.contains(place.get("placeName"))).toList();

		// AI 추천 (그룹은 통합 취향 프로필 없음)
		String aiResponse = openAiService.generateRecommendation("그룹 추천 (여러 사용자의 교집합)", allVisitedPlaces,
				filteredCandidates, "친구들", null, request.budgetMax(),
				getCurrentWeather(request.latitude(), request.longitude()), getCurrentTimeOfDay());

		return parseAiRecommendation(aiResponse, filteredCandidates, request.latitude(), request.longitude());
	}

	/**
	 * 게스트 추천 (방문 기록 제외 없이)
	 */
	public RecommendDto.RecommendResponse getGuestRecommendations(RecommendDto.RecommendRequest request)
			throws IOException {
		// 카카오맵에서 후보 장소 검색
		List<Map<String, Object>> candidates = kakaoMapService.searchNearbyPlaces(request.latitude(),
				request.longitude(), 3);

		// 방문 기록 없이 바로 AI 추천
		String aiResponse = openAiService.generateRecommendation("게스트 사용자 (취향 미파악)", List.of(), candidates,
				request.companion(), request.mood(), request.budgetMax(),
				getCurrentWeather(request.latitude(), request.longitude()), getCurrentTimeOfDay());

		return parseAiRecommendation(aiResponse, candidates, request.latitude(), request.longitude());
	}

	// === 헬퍼 메서드 ===

	/**
	 * 취향 프로필을 JSON 문자열로 변환
	 */
	private String buildTasteProfileJson(TasteProfile tasteProfile) {
		try {
			Map<String, Object> profileMap = new HashMap<>();

			// 음식 선호도
			if (tasteProfile.getFoodPreferences() != null && !tasteProfile.getFoodPreferences().isEmpty()) {
				profileMap.put("foodPreferences", tasteProfile.getFoodPreferences());
			}

			// 분위기 선호도
			if (tasteProfile.getAtmospherePreferences() != null && !tasteProfile.getAtmospherePreferences().isEmpty()) {
				profileMap.put("atmospherePreferences", tasteProfile.getAtmospherePreferences());
			}

			// 가격대
			if (tasteProfile.getPriceRange() != null && !tasteProfile.getPriceRange().isEmpty()) {
				profileMap.put("priceRange", tasteProfile.getPriceRange());
			}

			// 주요 활동 지역
			if (tasteProfile.getActiveAreas() != null && !tasteProfile.getActiveAreas().isEmpty()) {
				profileMap.put("activeAreas", tasteProfile.getActiveAreas());
			}

			// 빈 프로필인 경우 기본 메시지
			if (profileMap.isEmpty()) {
				return "아직 방문 기록이 없어 취향 프로필이 없습니다.";
			}

			return objectMapper.writeValueAsString(profileMap);
		} catch (IOException e) {
			System.err.println("취향 프로필 JSON 변환 실패: " + e.getMessage());
			return "{}";
		}
	}

	/**
	 * AI 응답을 파싱하고 카카오맵 후보와 매칭하여 좌표/주소 정보 채우기
	 */
	private RecommendDto.RecommendResponse parseAiRecommendation(String aiResponse,
			List<Map<String, Object>> candidates, double userLat, double userLng) throws IOException {
		JsonNode root = objectMapper.readTree(aiResponse);
		JsonNode recommendations = root.path("recommendations");

		List<RecommendDto.PlaceRecommendation> places = new ArrayList<>();

		for (JsonNode rec : recommendations) {
			String aiPlaceName = rec.path("placeName").asText();
			String reason = rec.path("reason").asText();

			// 카카오맵 후보에서 AI가 추천한 장소 찾기
			Map<String, Object> matchedCandidate = candidates.stream()
					.filter(candidate -> candidate.get("placeName") != null
							&& candidate.get("placeName").toString().contains(aiPlaceName))
					.findFirst().orElse(null);

			if (matchedCandidate != null) {
				// 매칭된 후보에서 정보 추출
				String address = (String) matchedCandidate.getOrDefault("address", "");
				Double latitude = matchedCandidate.get("y") != null
						? Double.parseDouble(matchedCandidate.get("y").toString())
						: 0.0;
				Double longitude = matchedCandidate.get("x") != null
						? Double.parseDouble(matchedCandidate.get("x").toString())
						: 0.0;
				String category = (String) matchedCandidate.getOrDefault("category", "");

				places.add(new RecommendDto.PlaceRecommendation(aiPlaceName, address, latitude, longitude, category,
						reason, null));
			} else {
				// 매칭 실패 시 빈 값으로 추가 (AI 추천은 유지)
				places.add(new RecommendDto.PlaceRecommendation(aiPlaceName, "", 0.0, 0.0, "", reason, null));
			}
		}

		String courseDescription = root.path("courseRoute").asText();

		return new RecommendDto.RecommendResponse(places, courseDescription);
	}

	private String getCurrentWeather(double latitude, double longitude) {
		return weatherService.getCurrentWeather(latitude, longitude);
	}

	private String getCurrentTimeOfDay() {
		return weatherService.getCurrentTimeOfDay();
	}
}
