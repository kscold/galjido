package com.galjido.domain.visit.dto;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

import jakarta.validation.constraints.NotNull;

import com.galjido.domain.visit.entity.Visit;

public class VisitDto {

	// Request: 사진 업로드 (multipart/form-data)
	public record UploadRequest(@NotNull List<String> photoUrls, @NotNull List<Double> latitudes,
			@NotNull List<Double> longitudes, @NotNull List<LocalDateTime> visitedDates) {
	}

	// Response: 업로드 결과
	public record UploadResponse(List<VisitResponse> visits, List<FailedPhoto> failed) {
	}

	public record FailedPhoto(String fileName, String reason) {
	}

	// Response: 방문 기록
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

	// Response: 통계
	public record StatsResponse(int totalVisits, Map<String, Integer> categoryBreakdown,
			Map<String, Integer> areaBreakdown, double avgSatisfaction, List<VisitResponse> recentVisits) {
	}
}
