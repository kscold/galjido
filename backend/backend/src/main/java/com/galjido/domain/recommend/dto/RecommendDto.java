package com.galjido.domain.recommend.dto;

import java.util.List;

public class RecommendDto {

	// Request
	public record RecommendRequest(Double latitude, Double longitude, String companion, // "커플", "친구", "혼자"
			String mood, // "조용한", "활기찬", "로맨틱"
			Integer budgetMin, Integer budgetMax) {
	}

	// Response
	public record PlaceRecommendation(String placeName, String address, Double latitude, Double longitude,
			String category, String reason, Integer estimatedPrice) {
	}

	public record RecommendResponse(List<PlaceRecommendation> recommendations, String courseDescription) {
	}

	// Group Recommend Request
	public record GroupRecommendRequest(List<Long> userIds, Double latitude, Double longitude, Integer budgetMin,
			Integer budgetMax) {
	}
}
