package com.galjido.domain.visit.service;

import java.io.IOException;
import java.time.LocalDateTime;
import java.util.*;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.galjido.domain.user.entity.User;
import com.galjido.domain.user.repository.UserRepository;
import com.galjido.domain.visit.dto.VisitDto;
import com.galjido.domain.visit.entity.Visit;
import com.galjido.domain.visit.repository.VisitRepository;
import com.galjido.domain.taste.service.TasteProfileService;
import com.galjido.infra.kakaomap.KakaoMapService;
import com.galjido.infra.openai.OpenAiService;

@Service
@Transactional(readOnly = true)
public class VisitService {

	private final VisitRepository visitRepository;
	private final UserRepository userRepository;
	private final OpenAiService openAiService;
	private final KakaoMapService kakaoMapService;
	private final TasteProfileService tasteProfileService;
	private final ObjectMapper objectMapper;

	public VisitService(VisitRepository visitRepository, UserRepository userRepository, OpenAiService openAiService,
			KakaoMapService kakaoMapService, TasteProfileService tasteProfileService, ObjectMapper objectMapper) {
		this.visitRepository = visitRepository;
		this.userRepository = userRepository;
		this.openAiService = openAiService;
		this.kakaoMapService = kakaoMapService;
		this.tasteProfileService = tasteProfileService;
		this.objectMapper = objectMapper;
	}

	/**
	 * 사진 업로드 → 방문 기록 생성 (EXIF + AI 분석 + Reverse Geocoding)
	 */
	@Transactional
	public VisitDto.UploadResponse uploadPhotos(Long userId, VisitDto.UploadRequest request) {
		User user = findUserById(userId);

		List<VisitDto.VisitResponse> successVisits = new ArrayList<>();
		List<VisitDto.FailedPhoto> failedPhotos = new ArrayList<>();

		for (int i = 0; i < request.photoUrls().size(); i++) {
			try {
				String photoUrl = request.photoUrls().get(i);
				double latitude = request.latitudes().get(i);
				double longitude = request.longitudes().get(i);
				LocalDateTime visitedAt = request.visitedDates().get(i);

				Visit visit = processPhoto(user, photoUrl, latitude, longitude, visitedAt);
				successVisits.add(VisitDto.VisitResponse.from(visit));

			} catch (Exception e) {
				failedPhotos.add(new VisitDto.FailedPhoto("photo_" + i, e.getMessage()));
			}
		}

		// 방문 기록이 추가되었으면 취향 프로필 자동 갱신
		if (!successVisits.isEmpty()) {
			try {
				tasteProfileService.updateTasteProfile(userId);
			} catch (Exception e) {
				// 취향 프로필 갱신 실패 시 로그만 남기고 계속 진행 (핵심 기능 아님)
				System.err.println("취향 프로필 갱신 실패: " + e.getMessage());
			}
		}

		return new VisitDto.UploadResponse(successVisits, failedPhotos);
	}

	/**
	 * 사진 처리 로직 (재사용 가능)
	 */
	private Visit processPhoto(User user, String photoUrl, double latitude, double longitude, LocalDateTime visitedAt)
			throws IOException {
		// 1. 카카오맵 Reverse Geocoding
		Map<String, String> addressInfo = kakaoMapService.coord2Address(latitude, longitude);

		// 2. OpenAI Vision 분석
		Map<String, Object> aiAnalysis = openAiService.analyzePhoto(photoUrl);

		// 3. Visit 엔티티 생성
		Visit visit = new Visit(user, "장소명 미정", addressInfo.getOrDefault("address", "주소 없음"), latitude, longitude,
				visitedAt, photoUrl);

		// 4. AI 분석 결과 업데이트
		String foodType = (String) aiAnalysis.getOrDefault("foodType", "기타");
		String atmosphere = (String) aiAnalysis.getOrDefault("atmosphere", "캐주얼");
		String priceRange = (String) aiAnalysis.getOrDefault("priceRange", "중가");
		Double satisfactionScore = convertToDouble(aiAnalysis.get("satisfactionScore"));

		visit.updateAiAnalysis(foodType, atmosphere, priceRange, satisfactionScore, aiAnalysis);

		return visitRepository.save(visit);
	}

	/**
	 * 내 방문 기록 조회
	 */
	public List<VisitDto.VisitResponse> getMyVisits(Long userId) {
		return visitRepository.findByUserId(userId).stream().map(VisitDto.VisitResponse::from)
				.collect(Collectors.toList());
	}

	/**
	 * 지도용 방문 기록 조회
	 */
	public List<VisitDto.VisitResponse> getVisitsForMap(Long userId) {
		return getMyVisits(userId);
	}

	/**
	 * 방문 통계
	 */
	public VisitDto.StatsResponse getStats(Long userId) {
		List<Visit> visits = visitRepository.findByUserId(userId);

		if (visits.isEmpty()) {
			return new VisitDto.StatsResponse(0, Map.of(), Map.of(), 0.0, List.of());
		}

		// 카테고리별 집계
		Map<String, Integer> categoryBreakdown = visits.stream().filter(v -> v.getFoodType() != null)
				.collect(Collectors.groupingBy(Visit::getFoodType, Collectors.summingInt(v -> 1)));

		// 지역별 집계 (주소에서 구 추출)
		Map<String, Integer> areaBreakdown = visits.stream().map(v -> extractRegion(v.getAddress()))
				.filter(Objects::nonNull)
				.collect(Collectors.groupingBy(region -> region, Collectors.summingInt(r -> 1)));

		// 평균 만족도
		double avgSatisfaction = visits.stream().map(Visit::getSatisfactionScore).filter(Objects::nonNull)
				.mapToDouble(Double::doubleValue).average().orElse(0.0);

		// 최근 방문 5개
		List<VisitDto.VisitResponse> recentVisits = visits.stream()
				.sorted(Comparator.comparing(Visit::getVisitedAt).reversed()).limit(5).map(VisitDto.VisitResponse::from)
				.collect(Collectors.toList());

		return new VisitDto.StatsResponse(visits.size(), categoryBreakdown, areaBreakdown, avgSatisfaction,
				recentVisits);
	}

	// === 헬퍼 메서드 ===

	private User findUserById(Long userId) {
		return userRepository.findById(userId).orElseThrow(() -> new IllegalArgumentException("사용자를 찾을 수 없습니다"));
	}

	private String extractRegion(String address) {
		if (address == null)
			return null;
		String[] parts = address.split(" ");
		return parts.length >= 2 ? parts[1] : null; // "서울특별시 강남구" → "강남구"
	}

	private Double convertToDouble(Object value) {
		if (value == null)
			return null;
		if (value instanceof Number) {
			return ((Number) value).doubleValue();
		}
		try {
			return Double.parseDouble(value.toString());
		} catch (NumberFormatException e) {
			return null;
		}
	}
}
