package com.galjido.domain.visit.service;

import java.io.IOException;
import java.time.LocalDateTime;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.galjido.domain.user.entity.User;
import com.galjido.domain.user.repository.UserRepository;
import com.galjido.domain.visit.dto.VisitMapResponse;
import com.galjido.domain.visit.dto.VisitResponse;
import com.galjido.domain.visit.dto.VisitStatsResponse;
import com.galjido.domain.visit.entity.Visit;
import com.galjido.domain.visit.repository.VisitRepository;
import com.galjido.global.error.BusinessException;
import com.galjido.infra.kakaomap.KakaoMapService;
import com.galjido.infra.openai.OpenAiService;

@Service
@Transactional(readOnly = true)
public class VisitService {

	private final VisitRepository visitRepository;
	private final UserRepository userRepository;
	private final OpenAiService openAiService;
	private final KakaoMapService kakaoMapService;

	public VisitService(VisitRepository visitRepository, UserRepository userRepository, OpenAiService openAiService,
			KakaoMapService kakaoMapService) {
		this.visitRepository = visitRepository;
		this.userRepository = userRepository;
		this.openAiService = openAiService;
		this.kakaoMapService = kakaoMapService;
	}

	/**
	 * 사진 업로드 → 방문 기록 생성 EXIF 데이터(위도/경도/날짜)는 프론트에서 추출해서 전달
	 */
	@Transactional
	public VisitResponse createVisit(Long userId, Double latitude, Double longitude, LocalDateTime visitedAt,
			String photoUrl) {
		User user = userRepository.findById(userId).orElseThrow(() -> BusinessException.notFound("사용자를 찾을 수 없습니다."));

		// 1. Visit 엔티티 생성 (기본 정보)
		Visit visit = new Visit(user, null, null, latitude, longitude, visitedAt, photoUrl);

		// 2. 카카오맵 Reverse Geocoding으로 주소 변환
		try {
			Map<String, String> addressInfo = kakaoMapService.coordToAddress(latitude, longitude);
			String address = addressInfo.getOrDefault("roadAddress", addressInfo.getOrDefault("address", ""));
			visit.updatePlaceInfo(null, address);
		} catch (IOException e) {
			// Geocoding 실패해도 저장은 진행
		}

		// 3. OpenAI Vision으로 사진 분석
		if (photoUrl != null && !photoUrl.isBlank()) {
			try {
				Map<String, Object> analysis = openAiService.analyzePhoto(photoUrl);
				visit.updateAiAnalysis((String) analysis.get("foodType"), (String) analysis.get("atmosphere"),
						(String) analysis.get("priceRange"),
						analysis.get("satisfactionScore") != null
								? ((Number) analysis.get("satisfactionScore")).doubleValue()
								: null,
						analysis);
			} catch (IOException e) {
				// AI 분석 실패해도 저장은 진행
			}
		}

		visitRepository.save(visit);
		return VisitResponse.from(visit);
	}

	/**
	 * 수동 방문 기록 생성 (EXIF 없는 경우)
	 */
	@Transactional
	public VisitResponse createVisitManual(Long userId, String placeName, String address, Double latitude,
			Double longitude, LocalDateTime visitedAt, String photoUrl) {
		User user = userRepository.findById(userId).orElseThrow(() -> BusinessException.notFound("사용자를 찾을 수 없습니다."));

		Visit visit = new Visit(user, placeName, address, latitude, longitude, visitedAt, photoUrl);
		visitRepository.save(visit);
		return VisitResponse.from(visit);
	}

	/**
	 * 내 방문 기록 조회
	 */
	public List<VisitResponse> getVisits(Long userId) {
		return visitRepository.findByUserIdOrderByVisitedAtDesc(userId).stream().map(VisitResponse::from).toList();
	}

	/**
	 * 지도용 방문 기록 (좌표 데이터)
	 */
	public List<VisitMapResponse> getVisitsForMap(Long userId) {
		return visitRepository.findByUserId(userId).stream()
				.filter(v -> v.getLatitude() != null && v.getLongitude() != null).map(VisitMapResponse::from).toList();
	}

	/**
	 * 방문 통계
	 */
	public VisitStatsResponse getStats(Long userId) {
		List<Visit> visits = visitRepository.findByUserId(userId);
		int total = visits.size();

		Map<String, Long> foodStats = visits.stream().filter(v -> v.getFoodType() != null)
				.collect(Collectors.groupingBy(Visit::getFoodType, Collectors.counting()));

		Map<String, Long> areaStats = new LinkedHashMap<>();
		for (Visit visit : visits) {
			if (visit.getAddress() != null && !visit.getAddress().isBlank()) {
				String area = extractArea(visit.getAddress());
				areaStats.merge(area, 1L, Long::sum);
			}
		}

		return new VisitStatsResponse(total, foodStats, areaStats);
	}

	private String extractArea(String address) {
		// "서울특별시 강남구 역삼동" → "강남구"
		String[] parts = address.split(" ");
		if (parts.length >= 2) {
			return parts[1];
		}
		return address;
	}
}
