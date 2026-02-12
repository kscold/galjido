package com.galjido.domain.recommend.dto;

import java.util.List;

public record RecommendResponse(List<PlaceRecommendation> recommendations, String aiComment) {
	public record PlaceRecommendation(String placeName, String address, Double latitude, Double longitude,
			String category, String reason, String phone, String placeUrl) {
	}
}
