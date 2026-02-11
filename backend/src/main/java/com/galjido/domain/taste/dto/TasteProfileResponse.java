package com.galjido.domain.taste.dto;

import java.time.LocalDateTime;
import java.util.Map;

import com.galjido.domain.taste.entity.TasteProfile;

public record TasteProfileResponse(Long id, Long userId, Map<String, Double> foodPreferences,
		Map<String, Double> atmospherePreferences, Map<String, Integer> priceRange, Map<String, Double> activeAreas,
		LocalDateTime updatedAt) {
	public static TasteProfileResponse from(TasteProfile profile) {
		return new TasteProfileResponse(profile.getId(), profile.getUser().getId(), profile.getFoodPreferences(),
				profile.getAtmospherePreferences(), profile.getPriceRange(), profile.getActiveAreas(),
				profile.getUpdatedAt());
	}
}
