package com.galjido.domain.visit.dto;

import java.time.LocalDateTime;
import java.util.Map;

import com.galjido.domain.visit.entity.Visit;

public record VisitResponse(Long id, String placeName, String address, Double latitude, Double longitude,
		LocalDateTime visitedAt, String photoUrl, String foodType, String atmosphere, String priceRange,
		Double satisfactionScore, Map<String, Object> aiAnalysis, LocalDateTime createdAt) {
	public static VisitResponse from(Visit visit) {
		return new VisitResponse(visit.getId(), visit.getPlaceName(), visit.getAddress(), visit.getLatitude(),
				visit.getLongitude(), visit.getVisitedAt(), visit.getPhotoUrl(), visit.getFoodType(),
				visit.getAtmosphere(), visit.getPriceRange(), visit.getSatisfactionScore(), visit.getAiAnalysis(),
				visit.getCreatedAt());
	}
}
