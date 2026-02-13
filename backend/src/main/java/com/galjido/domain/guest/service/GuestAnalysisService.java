package com.galjido.domain.guest.service;

import java.io.IOException;
import java.time.LocalDateTime;
import java.util.ArrayList;
import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.galjido.domain.guest.dto.GuestDto;
import com.galjido.domain.user.entity.User;
import com.galjido.domain.user.repository.UserRepository;
import com.galjido.domain.visit.entity.Visit;
import com.galjido.domain.visit.repository.VisitRepository;
import com.galjido.infra.kakaomap.KakaoMapService;
import com.galjido.infra.openai.OpenAiService;

@Service
@Transactional(readOnly = true)
public class GuestAnalysisService {

	private final OpenAiService openAiService;
	private final KakaoMapService kakaoMapService;
	private final VisitRepository visitRepository;
	private final UserRepository userRepository;

	public GuestAnalysisService(OpenAiService openAiService, KakaoMapService kakaoMapService,
			VisitRepository visitRepository, UserRepository userRepository) {
		this.openAiService = openAiService;
		this.kakaoMapService = kakaoMapService;
		this.visitRepository = visitRepository;
		this.userRepository = userRepository;
	}

	/**
	 * 게스트 사진 분석 (AI 분석만, DB 저장 없음)
	 */
	public GuestDto.AnalyzeResponse analyzePhotos(GuestDto.AnalyzeRequest request) {
		List<GuestDto.PhotoAnalysisResult> results = new ArrayList<>();
		List<GuestDto.FailedPhoto> failed = new ArrayList<>();

		for (GuestDto.PhotoInput photo : request.photos()) {
			try {
				GuestDto.PhotoAnalysisResult result = analyzePhoto(photo);
				results.add(result);
			} catch (Exception e) {
				failed.add(new GuestDto.FailedPhoto(photo.photoUrl(), e.getMessage()));
			}
		}

		return new GuestDto.AnalyzeResponse(results, failed);
	}

	/**
	 * 분석 결과를 DB에 저장 (로그인 필요)
	 */
	@Transactional
	public GuestDto.SaveResponse saveAsVisits(Long userId, GuestDto.SaveRequest request) {
		User user = userRepository.findById(userId)
				.orElseThrow(() -> new IllegalArgumentException("사용자를 찾을 수 없습니다"));

		int savedCount = 0;
		for (GuestDto.PhotoAnalysisResult result : request.results()) {
			Visit visit = new Visit(
					user,
					result.foodName() != null ? result.foodName() : "장소명 미정",
					result.address() != null ? result.address() : "주소 없음",
					result.latitude(),
					result.longitude(),
					result.visitedDate() != null ? result.visitedDate() : LocalDateTime.now(),
					result.photoUrl());

			visit.updateAiAnalysis(
					result.foodType(),
					result.atmosphere(),
					result.priceRange(),
					result.satisfactionScore(),
					result.aiAnalysis());

			visitRepository.save(visit);
			savedCount++;
		}

		return new GuestDto.SaveResponse(savedCount, savedCount + "개의 방문 기록이 저장되었습니다");
	}

	/**
	 * 개별 사진 분석 (Reverse Geocoding + AI Vision)
	 */
	private GuestDto.PhotoAnalysisResult analyzePhoto(GuestDto.PhotoInput photo) throws IOException {
		// 1. 주소 변환 (GPS가 있는 경우)
		String address = "주소 없음";
		if (photo.latitude() != null && photo.longitude() != null) {
			Map<String, String> addressInfo = kakaoMapService.coord2Address(photo.latitude(), photo.longitude());
			address = addressInfo.getOrDefault("address", "주소 없음");
		}

		// 2. OpenAI Vision 분석
		Map<String, Object> aiAnalysis = openAiService.analyzePhoto(photo.photoUrl());

		// 3. 분석 결과 추출
		String foodType = (String) aiAnalysis.getOrDefault("foodType", "기타");
		String foodName = (String) aiAnalysis.getOrDefault("foodName", null);
		String atmosphere = (String) aiAnalysis.getOrDefault("atmosphere", "캐주얼");
		String priceRange = (String) aiAnalysis.getOrDefault("priceRange", "중가");
		Integer estimatedPrice = convertToInteger(aiAnalysis.get("estimatedPrice"));
		Double satisfactionScore = convertToDouble(aiAnalysis.get("satisfactionScore"));
		List<String> tags = aiAnalysis.containsKey("tags") ? (List<String>) aiAnalysis.get("tags") : List.of();
		String description = (String) aiAnalysis.getOrDefault("description", "");

		return new GuestDto.PhotoAnalysisResult(
				photo.photoUrl(),
				address,
				photo.latitude(),
				photo.longitude(),
				photo.visitedDate(),
				foodType,
				foodName,
				atmosphere,
				priceRange,
				estimatedPrice,
				satisfactionScore,
				tags,
				description,
				aiAnalysis);
	}

	private Double convertToDouble(Object value) {
		if (value == null) return null;
		if (value instanceof Number) return ((Number) value).doubleValue();
		try {
			return Double.parseDouble(value.toString());
		} catch (NumberFormatException e) {
			return null;
		}
	}

	private Integer convertToInteger(Object value) {
		if (value == null) return null;
		if (value instanceof Number) return ((Number) value).intValue();
		try {
			return Integer.parseInt(value.toString());
		} catch (NumberFormatException e) {
			return null;
		}
	}
}
