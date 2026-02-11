package com.galjido.domain.recommend.dto;

import java.util.List;

import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;

public record GroupRecommendRequest(@NotEmpty List<Long> userIds, @NotNull Double latitude, @NotNull Double longitude,
		String mood, Integer budget, Double radiusKm) {
	public double getRadiusOrDefault() {
		return radiusKm != null ? radiusKm : 2.0;
	}
}
