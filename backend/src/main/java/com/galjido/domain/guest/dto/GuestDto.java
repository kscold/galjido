package com.galjido.domain.guest.dto;

import java.time.LocalDateTime;
import java.util.List;
import java.util.Map;

import jakarta.validation.constraints.NotEmpty;
import jakarta.validation.constraints.NotNull;

public class GuestDto {

	public record PhotoInput(
			@NotNull String photoUrl,
			Double latitude,
			Double longitude,
			LocalDateTime visitedDate) {
	}

	public record AnalyzeRequest(
			@NotEmpty List<PhotoInput> photos) {
	}

	public record PhotoAnalysisResult(
			String photoUrl,
			String address,
			Double latitude,
			Double longitude,
			LocalDateTime visitedDate,
			String foodType,
			String foodName,
			String atmosphere,
			String priceRange,
			Integer estimatedPrice,
			Double satisfactionScore,
			List<String> tags,
			String description,
			Map<String, Object> aiAnalysis) {
	}

	public record AnalyzeResponse(
			List<PhotoAnalysisResult> results,
			List<FailedPhoto> failed) {
	}

	public record FailedPhoto(
			String photoUrl,
			String reason) {
	}

	public record SaveRequest(
			@NotEmpty List<PhotoAnalysisResult> results) {
	}

	public record SaveResponse(
			int savedCount,
			String message) {
	}
}
