package com.galjido.domain.taste.service;

import java.io.IOException;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.galjido.domain.taste.entity.TasteProfile;
import com.galjido.domain.taste.repository.TasteProfileRepository;
import com.galjido.domain.user.entity.User;
import com.galjido.domain.user.repository.UserRepository;
import com.galjido.domain.visit.entity.Visit;
import com.galjido.domain.visit.repository.VisitRepository;
import com.galjido.infra.openai.OpenAiService;

@Service
@Transactional(readOnly = true)
public class TasteProfileService {

	private final TasteProfileRepository tasteProfileRepository;
	private final UserRepository userRepository;
	private final VisitRepository visitRepository;
	private final OpenAiService openAiService;
	private final ObjectMapper objectMapper;

	public TasteProfileService(TasteProfileRepository tasteProfileRepository, UserRepository userRepository,
			VisitRepository visitRepository, OpenAiService openAiService, ObjectMapper objectMapper) {
		this.tasteProfileRepository = tasteProfileRepository;
		this.userRepository = userRepository;
		this.visitRepository = visitRepository;
		this.openAiService = openAiService;
		this.objectMapper = objectMapper;
	}

	/**
	 * 내 취향 프로필 조회 (없으면 생성)
	 */
	@Transactional
	public TasteProfile getOrCreateTasteProfile(Long userId) {
		return tasteProfileRepository.findByUserId(userId).orElseGet(() -> createTasteProfile(userId));
	}

	/**
	 * 취향 프로필 갱신 (방문 기록 기반 AI 분석)
	 */
	@Transactional
	public TasteProfile updateTasteProfile(Long userId) throws IOException {
		// 방문 기록 조회
		List<Visit> visits = visitRepository.findByUserId(userId);

		if (visits.isEmpty()) {
			throw new IllegalStateException("방문 기록이 없어 취향 프로필을 생성할 수 없습니다");
		}

		// AI 분석
		List<Map<String, Object>> visitHistory = visits.stream().map(this::visitToMap).collect(Collectors.toList());

		String aiAnalysis = openAiService.analyzeTasteProfile(visitHistory);
		Map<String, Object> tasteData = objectMapper.readValue(aiAnalysis, new TypeReference<>() {
		});

		// 프로필 업데이트
		TasteProfile profile = getOrCreateTasteProfile(userId);
		profile.updatePreferences(castToDoubleMap(tasteData.get("foodPreferences")),
				castToDoubleMap(tasteData.get("atmospherePreferences")), castToIntegerMap(tasteData.get("priceRange")),
				castToDoubleMap(tasteData.get("activeAreas")));

		return tasteProfileRepository.save(profile);
	}

	// === 헬퍼 메서드 ===

	private TasteProfile createTasteProfile(Long userId) {
		User user = userRepository.findById(userId).orElseThrow(() -> new IllegalArgumentException("사용자를 찾을 수 없습니다"));
		TasteProfile profile = new TasteProfile(user);
		return tasteProfileRepository.save(profile);
	}

	private Map<String, Object> visitToMap(Visit visit) {
		Map<String, Object> map = new HashMap<>();
		map.put("placeName", visit.getPlaceName());
		map.put("foodType", visit.getFoodType());
		map.put("atmosphere", visit.getAtmosphere());
		map.put("priceRange", visit.getPriceRange());
		map.put("satisfactionScore", visit.getSatisfactionScore());
		return map;
	}

	@SuppressWarnings("unchecked")
	private Map<String, Double> castToDoubleMap(Object obj) {
		if (obj instanceof Map) {
			Map<String, Object> map = (Map<String, Object>) obj;
			return map.entrySet().stream()
					.collect(Collectors.toMap(Map.Entry::getKey, e -> ((Number) e.getValue()).doubleValue()));
		}
		return new HashMap<>();
	}

	@SuppressWarnings("unchecked")
	private Map<String, Integer> castToIntegerMap(Object obj) {
		if (obj instanceof Map) {
			Map<String, Object> map = (Map<String, Object>) obj;
			return map.entrySet().stream()
					.collect(Collectors.toMap(Map.Entry::getKey, e -> ((Number) e.getValue()).intValue()));
		}
		return new HashMap<>();
	}
}
