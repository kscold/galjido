package com.galjido.domain.recommend.service;

import java.io.IOException;
import java.time.LocalTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.galjido.domain.recommend.dto.GroupRecommendRequest;
import com.galjido.domain.recommend.dto.RecommendRequest;
import com.galjido.domain.recommend.dto.RecommendResponse;
import com.galjido.domain.recommend.dto.RecommendResponse.PlaceRecommendation;
import com.galjido.domain.taste.entity.TasteProfile;
import com.galjido.domain.taste.repository.TasteProfileRepository;
import com.galjido.domain.visit.repository.VisitRepository;
import com.galjido.infra.kakaomap.KakaoMapService;
import com.galjido.infra.openai.OpenAiService;

@Service
public class RecommendService {

	private final VisitRepository visitRepository;
	private final TasteProfileRepository tasteProfileRepository;
	private final OpenAiService openAiService;
	private final KakaoMapService kakaoMapService;
	private final ObjectMapper objectMapper;

	public RecommendService(VisitRepository visitRepository, TasteProfileRepository tasteProfileRepository,
			OpenAiService openAiService, KakaoMapService kakaoMapService) {
		this.visitRepository = visitRepository;
		this.tasteProfileRepository = tasteProfileRepository;
		this.openAiService = openAiService;
		this.kakaoMapService = kakaoMapService;
		this.objectMapper = new ObjectMapper();
	}

	/**
	 * AI 맞춤 추천
	 */
	public RecommendResponse recommend(RecommendRequest request) {
		// 1. 방문한 장소 목록 조회
		List<String> visitedPlaces = visitRepository.findVisitedPlaceNamesByUserId(request.userId());

		// 2. 취향 프로필 조회
		TasteProfile tasteProfile = tasteProfileRepository.findByUserId(request.userId()).orElse(null);
		String tasteProfileJson = tasteProfile != null ? tasteProfileToString(tasteProfile) : "프로필 없음 (신규 사용자)";

		// 3. 카카오맵에서 후보 장소 검색
		List<Map<String, Object>> candidates;
		try {
			int radiusMeters = (int) (request.getRadiusOrDefault() * 1000);

			// 음식 카테고리가 있으면 키워드 검색, 없으면 카테고리 검색
			if (request.foodCategory() != null && !request.foodCategory().isBlank()) {
				candidates = kakaoMapService.searchByKeyword(request.foodCategory(), request.latitude(),
						request.longitude(), radiusMeters);
			} else {
				// 음식점(FD6) + 카페(CE7) 검색
				candidates = new ArrayList<>();
				candidates.addAll(
						kakaoMapService.searchByCategory("FD6", request.latitude(), request.longitude(), radiusMeters));
				candidates.addAll(
						kakaoMapService.searchByCategory("CE7", request.latitude(), request.longitude(), radiusMeters));
			}
		} catch (IOException e) {
			throw new RuntimeException("장소 검색 실패: " + e.getMessage(), e);
		}

		// 4. 이미 방문한 곳 제외
		candidates.removeIf(c -> visitedPlaces.contains(c.get("placeName")));

		if (candidates.isEmpty()) {
			return new RecommendResponse(List.of(), "주변에 아직 방문하지 않은 장소를 찾지 못했어요. 검색 범위를 넓혀보세요!");
		}

		// 5. GPT-4o에 추천 요청
		try {
			String timeOfDay = getTimeOfDay();
			String aiResponse = openAiService.generateRecommendation(tasteProfileJson, visitedPlaces, candidates,
					request.companion(), request.mood(), request.budget(), null, timeOfDay);

			return parseRecommendResponse(aiResponse, candidates);
		} catch (IOException e) {
			throw new RuntimeException("AI 추천 생성 실패: " + e.getMessage(), e);
		}
	}

	/**
	 * 그룹 추천
	 */
	public RecommendResponse groupRecommend(GroupRecommendRequest request) {
		// 모든 유저의 방문 장소 합산
		List<String> allVisitedPlaces = visitRepository.findVisitedPlaceNamesByUserIds(request.userIds());

		// 카카오맵에서 후보 검색
		List<Map<String, Object>> candidates;
		try {
			int radiusMeters = (int) (request.getRadiusOrDefault() * 1000);
			candidates = new ArrayList<>();
			candidates.addAll(
					kakaoMapService.searchByCategory("FD6", request.latitude(), request.longitude(), radiusMeters));
			candidates.addAll(
					kakaoMapService.searchByCategory("CE7", request.latitude(), request.longitude(), radiusMeters));
		} catch (IOException e) {
			throw new RuntimeException("장소 검색 실패: " + e.getMessage(), e);
		}

		// 모두가 안 가본 곳만 남기기
		candidates.removeIf(c -> allVisitedPlaces.contains(c.get("placeName")));

		if (candidates.isEmpty()) {
			return new RecommendResponse(List.of(), "모두가 방문하지 않은 장소를 찾지 못했어요.");
		}

		try {
			String aiResponse = openAiService.generateRecommendation("그룹 추천 (취향 교집합 필요)", allVisitedPlaces, candidates,
					"그룹 (" + request.userIds().size() + "명)", request.mood(), request.budget(), null, getTimeOfDay());
			return parseRecommendResponse(aiResponse, candidates);
		} catch (IOException e) {
			throw new RuntimeException("AI 추천 생성 실패: " + e.getMessage(), e);
		}
	}

	private RecommendResponse parseRecommendResponse(String aiResponse, List<Map<String, Object>> candidates) {
		try {
			JsonNode root = objectMapper.readTree(aiResponse);
			JsonNode recs = root.path("recommendations");
			String aiComment = root.path("aiComment").asText("맛있는 식사 되세요!");

			List<PlaceRecommendation> recommendations = new ArrayList<>();
			if (recs.isArray()) {
				for (JsonNode rec : recs) {
					String placeName = rec.path("placeName").asText();

					// 후보 목록에서 상세 정보 매칭
					Map<String, Object> matched = candidates.stream().filter(c -> placeName.equals(c.get("placeName")))
							.findFirst().orElse(null);

					recommendations.add(
							new PlaceRecommendation(placeName, matched != null ? (String) matched.get("address") : "",
									matched != null ? (Double) matched.get("latitude") : null,
									matched != null ? (Double) matched.get("longitude") : null,
									matched != null ? (String) matched.get("category") : "",
									rec.path("reason").asText(""), matched != null ? (String) matched.get("phone") : "",
									matched != null ? (String) matched.get("placeUrl") : ""));
				}
			}

			return new RecommendResponse(recommendations, aiComment);
		} catch (Exception e) {
			return new RecommendResponse(List.of(), "추천 결과 파싱 중 오류: " + e.getMessage());
		}
	}

	private String tasteProfileToString(TasteProfile profile) {
		try {
			Map<String, Object> map = Map.of("foodPreferences",
					profile.getFoodPreferences() != null ? profile.getFoodPreferences() : Map.of(),
					"atmospherePreferences",
					profile.getAtmospherePreferences() != null ? profile.getAtmospherePreferences() : Map.of(),
					"priceRange", profile.getPriceRange() != null ? profile.getPriceRange() : Map.of(), "activeAreas",
					profile.getActiveAreas() != null ? profile.getActiveAreas() : Map.of());
			return objectMapper.writeValueAsString(map);
		} catch (Exception e) {
			return "프로필 없음";
		}
	}

	private String getTimeOfDay() {
		int hour = LocalTime.now().getHour();
		if (hour < 11)
			return "아침";
		if (hour < 14)
			return "점심";
		if (hour < 17)
			return "오후";
		if (hour < 21)
			return "저녁";
		return "야식";
	}
}
