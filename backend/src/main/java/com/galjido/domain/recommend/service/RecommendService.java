package com.galjido.domain.recommend.service;

import java.io.IOException;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.galjido.domain.recommend.dto.RecommendDto;
import com.galjido.domain.visit.repository.VisitRepository;
import com.galjido.infra.kakaomap.KakaoMapService;
import com.galjido.infra.openai.OpenAiService;
import com.galjido.infra.weather.WeatherService;

@Service
@Transactional(readOnly = true)
public class RecommendService {

	private final VisitRepository visitRepository;
	private final OpenAiService openAiService;
	private final KakaoMapService kakaoMapService;
	private final WeatherService weatherService;
	private final ObjectMapper objectMapper;

	public RecommendService(VisitRepository visitRepository, OpenAiService openAiService,
			KakaoMapService kakaoMapService, WeatherService weatherService, ObjectMapper objectMapper) {
		this.visitRepository = visitRepository;
		this.openAiService = openAiService;
		this.kakaoMapService = kakaoMapService;
		this.weatherService = weatherService;
		this.objectMapper = objectMapper;
	}

	/**
	 * AI 맞춤 추천
	 */
	public RecommendDto.RecommendResponse getRecommendations(Long userId, RecommendDto.RecommendRequest request)
			throws IOException {
		// 1. 방문한 장소 목록 조회 (제외용)
		List<String> visitedPlaces = visitRepository.findVisitedPlaceNamesByUserId(userId);

		// 2. 카카오맵에서 후보 장소 검색
		List<Map<String, Object>> candidates = kakaoMapService.searchNearbyPlaces(request.latitude(),
				request.longitude(), 3); // 반경 3km

		// 3. 후보에서 방문한 장소 제외
		List<Map<String, Object>> filteredCandidates = candidates.stream()
				.filter(place -> !visitedPlaces.contains(place.get("placeName"))).toList();

		// 4. OpenAI로 최종 추천 생성
		String aiResponse = openAiService.generateRecommendation("사용자 취향 프로필 (TODO)", visitedPlaces, filteredCandidates,
				request.companion(), request.mood(), request.budgetMax(), getCurrentWeather(), getCurrentTimeOfDay());

		// 5. AI 응답 파싱
		return parseAiRecommendation(aiResponse, request.latitude(), request.longitude());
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

		// AI 추천
		String aiResponse = openAiService.generateRecommendation("그룹 취향 프로필 (TODO)", allVisitedPlaces,
				filteredCandidates, "친구들", null, request.budgetMax(), getCurrentWeather(), getCurrentTimeOfDay());

		return parseAiRecommendation(aiResponse, request.latitude(), request.longitude());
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
				request.companion(), request.mood(), request.budgetMax(), getCurrentWeather(), getCurrentTimeOfDay());

		return parseAiRecommendation(aiResponse, request.latitude(), request.longitude());
	}

	// === 헬퍼 메서드 ===

	private RecommendDto.RecommendResponse parseAiRecommendation(String aiResponse, double userLat, double userLng)
			throws IOException {
		JsonNode root = objectMapper.readTree(aiResponse);
		JsonNode recommendations = root.path("recommendations");

		List<RecommendDto.PlaceRecommendation> places = new ArrayList<>();
		for (JsonNode rec : recommendations) {
			places.add(new RecommendDto.PlaceRecommendation(rec.path("placeName").asText(), "", // address
					0.0, // latitude
					0.0, // longitude
					"", // category
					rec.path("reason").asText(), null // estimatedPrice
			));
		}

		String courseDescription = root.path("courseRoute").asText();

		return new RecommendDto.RecommendResponse(places, courseDescription);
	}

	private String getCurrentWeather() {
		// WeatherService 사용 (위도/경도는 추천 요청 시 전달 가능하도록 개선 가능)
		return weatherService.getCurrentWeather(37.5665, 126.978); // 기본값: 서울
	}

	private String getCurrentTimeOfDay() {
		return weatherService.getCurrentTimeOfDay();
	}
}
