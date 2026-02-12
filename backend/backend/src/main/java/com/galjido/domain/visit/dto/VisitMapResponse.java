package com.galjido.domain.visit.dto;

import com.galjido.domain.visit.entity.Visit;

public record VisitMapResponse(Long id, String placeName, Double latitude, Double longitude, String foodType,
		Double satisfactionScore) {
	public static VisitMapResponse from(Visit visit) {
		return new VisitMapResponse(visit.getId(), visit.getPlaceName(), visit.getLatitude(), visit.getLongitude(),
				visit.getFoodType(), visit.getSatisfactionScore());
	}
}
