package com.galjido.domain.taste.service;

import java.io.IOException;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.fasterxml.jackson.databind.ObjectMapper;
import com.galjido.domain.taste.dto.TasteProfileResponse;
import com.galjido.domain.taste.entity.TasteProfile;
import com.galjido.domain.taste.repository.TasteProfileRepository;
import com.galjido.domain.visit.entity.Visit;
import com.galjido.domain.visit.repository.VisitRepository;
import com.galjido.global.error.BusinessException;
import com.galjido.infra.openai.OpenAiService;

@Service
@Transactional(readOnly = true)
public class TasteProfileService {

	private final TasteProfileRepository tasteProfileRepository;
	private final VisitRepository visitRepository;
	private final OpenAiService openAiService;
	private final ObjectMapper objectMapper;

	public TasteProfileService(TasteProfileRepository tasteProfileRepository, VisitRepository visitRepository,
			OpenAiService openAiService) {
		this.tasteProfileRepository = tasteProfileRepository;
		this.visitRepository = visitRepository;
		this.openAiService = openAiService;
		this.objectMapper = new ObjectMapper();
	}

	public TasteProfileResponse getTasteProfile(Long userId) {
		TasteProfile profile = tasteProfileRepository.findByUserId(userId)
				.orElseThrow(() -> BusinessException.notFound("취향 프로필이 없습니다."));
		return TasteProfileResponse.from(profile);
	}

	/**
	 * 방문 기록 기반으로 취향 프로필 자동 갱신
	 */
	@Transactional
	@SuppressWarnings("unchecked")
	public TasteProfileResponse refreshTasteProfile(Long userId) {
		TasteProfile profile = tasteProfileRepository.findByUserId(userId)
				.orElseThrow(() -> BusinessException.notFound("취향 프로필이 없습니다."));

		List<Visit> visits = visitRepository.findByUserId(userId);
		if (visits.isEmpty()) {
			return TasteProfileResponse.from(profile);
		}

		// 방문 기록을 맵 리스트로 변환
		List<Map<String, Object>> visitHistory = visits.stream().map(v -> {
			Map<String, Object> map = new LinkedHashMap<>();
			map.put("placeName", v.getPlaceName());
			map.put("foodType", v.getFoodType());
			map.put("atmosphere", v.getAtmosphere());
			map.put("priceRange", v.getPriceRange());
			map.put("address", v.getAddress());
			map.put("satisfactionScore", v.getSatisfactionScore());
			return map;
		}).toList();

		try {
			String analysisJson = openAiService.analyzeTasteProfile(visitHistory);
			Map<String, Object> analysis = objectMapper.readValue(analysisJson, Map.class);

			profile.updatePreferences((Map<String, Double>) analysis.get("foodPreferences"),
					(Map<String, Double>) analysis.get("atmospherePreferences"),
					objectMapper.convertValue(analysis.get("priceRange"), Map.class),
					(Map<String, Double>) analysis.get("activeAreas"));
		} catch (IOException e) {
			throw new RuntimeException("취향 프로필 분석 실패: " + e.getMessage(), e);
		}

		return TasteProfileResponse.from(profile);
	}
}
