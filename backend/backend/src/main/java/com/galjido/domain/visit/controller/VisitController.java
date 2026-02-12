package com.galjido.domain.visit.controller;

import java.util.List;

import jakarta.validation.Valid;

import org.springframework.web.bind.annotation.*;

import com.galjido.domain.visit.dto.VisitDto;
import com.galjido.domain.visit.service.VisitService;
import com.galjido.global.util.ApiResponse;

@RestController
@RequestMapping("/api/visits")
public class VisitController {

	private final VisitService visitService;

	public VisitController(VisitService visitService) {
		this.visitService = visitService;
	}

	/**
	 * 사진 업로드 → 방문 기록 생성
	 */
	@PostMapping("/upload")
	public ApiResponse<VisitDto.UploadResponse> uploadPhotos(@RequestParam Long userId,
			@Valid @RequestBody VisitDto.UploadRequest request) {
		VisitDto.UploadResponse response = visitService.uploadPhotos(userId, request);
		return ApiResponse.success(response, response.visits().size() + "개의 방문 기록이 생성되었습니다");
	}

	/**
	 * 내 방문 기록 조회
	 */
	@GetMapping
	public ApiResponse<List<VisitDto.VisitResponse>> getMyVisits(@RequestParam Long userId) {
		List<VisitDto.VisitResponse> visits = visitService.getMyVisits(userId);
		return ApiResponse.success(visits);
	}

	/**
	 * 지도용 방문 기록 조회
	 */
	@GetMapping("/map")
	public ApiResponse<List<VisitDto.VisitResponse>> getVisitsForMap(@RequestParam Long userId) {
		List<VisitDto.VisitResponse> visits = visitService.getVisitsForMap(userId);
		return ApiResponse.success(visits);
	}

	/**
	 * 방문 통계
	 */
	@GetMapping("/stats")
	public ApiResponse<VisitDto.StatsResponse> getStats(@RequestParam Long userId) {
		VisitDto.StatsResponse stats = visitService.getStats(userId);
		return ApiResponse.success(stats);
	}

	/**
	 * 특정 방문 기록 상세 조회
	 */
	@GetMapping("/{id}")
	public ApiResponse<VisitDto.VisitResponse> getVisitById(@PathVariable Long id, @RequestParam Long userId) {
		VisitDto.VisitResponse visit = visitService.getVisitById(id, userId);
		return ApiResponse.success(visit);
	}

	/**
	 * 방문 기록 삭제
	 */
	@DeleteMapping("/{id}")
	public ApiResponse<Void> deleteVisit(@PathVariable Long id, @RequestParam Long userId) {
		visitService.deleteVisit(id, userId);
		return ApiResponse.success(null, "방문 기록이 삭제되었습니다");
	}
}
