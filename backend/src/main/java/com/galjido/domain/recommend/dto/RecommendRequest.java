package com.galjido.domain.recommend.dto;

import jakarta.validation.constraints.NotNull;

public record RecommendRequest(@NotNull Long userId, Double latitude, Double longitude, String companion, // "커플", "친구",
																											// "혼자",
																											// "가족"
		String mood, // "조용한", "활기찬", "로맨틱", "캐주얼"
		Integer budget, // 1인당 예산 (원)
		String foodCategory, // 선호 음식 카테고리 (nullable = 아무거나)
		Double radiusKm // 검색 반경 (km, 기본 2km)
) {
	public double getRadiusOrDefault() {
		return radiusKm != null ? radiusKm : 2.0;
	}
}
