package com.galjido.domain.visit.controller;

import java.util.List;

import jakarta.validation.Valid;

import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import com.galjido.domain.visit.dto.VisitDto;
import com.galjido.domain.visit.service.VisitService;
import com.galjido.global.security.CustomUserDetails;
import com.galjido.global.util.ApiResponse;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/visits")
@RequiredArgsConstructor
public class VisitController {

	private final VisitService visitService;

	/**
	 * 사진 업로드 → 방문 기록 생성
	 */
	@PostMapping("/upload")
	public ApiResponse<VisitDto.UploadResponse> uploadPhotos(
			@AuthenticationPrincipal CustomUserDetails userDetails,
			@Valid @RequestBody VisitDto.UploadRequest request) {
		VisitDto.UploadResponse response = visitService.uploadPhotos(userDetails.getId(), request);
		return ApiResponse.success(response, response.visits().size() + "개의 방문 기록이 생성되었습니다");
	}

	/**
	 * 내 방문 기록 조회
	 */
	@GetMapping
	public ApiResponse<List<VisitDto.VisitResponse>> getMyVisits(
			@AuthenticationPrincipal CustomUserDetails userDetails) {
		List<VisitDto.VisitResponse> visits = visitService.getMyVisits(userDetails.getId());
		return ApiResponse.success(visits);
	}

	/**
	 * 지도용 방문 기록 조회
	 */
	@GetMapping("/map")
	public ApiResponse<List<VisitDto.VisitResponse>> getVisitsForMap(
			@AuthenticationPrincipal CustomUserDetails userDetails) {
		List<VisitDto.VisitResponse> visits = visitService.getVisitsForMap(userDetails.getId());
		return ApiResponse.success(visits);
	}

	/**
	 * 방문 통계
	 */
	@GetMapping("/stats")
	public ApiResponse<VisitDto.StatsResponse> getStats(@AuthenticationPrincipal CustomUserDetails userDetails) {
		VisitDto.StatsResponse stats = visitService.getStats(userDetails.getId());
		return ApiResponse.success(stats);
	}
}
