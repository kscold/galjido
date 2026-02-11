package com.galjido.domain.visit.controller;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.galjido.domain.visit.dto.VisitMapResponse;
import com.galjido.domain.visit.dto.VisitResponse;
import com.galjido.domain.visit.dto.VisitStatsResponse;
import com.galjido.domain.visit.service.VisitService;
import com.galjido.global.error.ApiResponse;

@RestController
@RequestMapping("/api/visits")
public class VisitController {

	private final VisitService visitService;

	public VisitController(VisitService visitService) {
		this.visitService = visitService;
	}

	/**
	 * 사진 업로드 → 방문 기록 생성 EXIF 데이터(위도/경도/날짜)는 프론트에서 추출해서 전달
	 */
	@PostMapping("/upload")
	public ResponseEntity<ApiResponse<VisitResponse>> upload(@RequestParam Long userId, @RequestParam Double latitude,
			@RequestParam Double longitude, @RequestParam(required = false) String visitedAt,
			@RequestParam(required = false) String photoUrl) {

		LocalDateTime dateTime = visitedAt != null ? LocalDateTime.parse(visitedAt) : LocalDateTime.now();

		VisitResponse response = visitService.createVisit(userId, latitude, longitude, dateTime, photoUrl);
		return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.created(response));
	}

	/**
	 * 수동 방문 기록 생성
	 */
	@PostMapping("/manual")
	public ResponseEntity<ApiResponse<VisitResponse>> createManual(@RequestParam Long userId,
			@RequestParam String placeName, @RequestParam(required = false) String address,
			@RequestParam(required = false) Double latitude, @RequestParam(required = false) Double longitude,
			@RequestParam(required = false) String visitedAt, @RequestParam(required = false) String photoUrl) {

		LocalDateTime dateTime = visitedAt != null ? LocalDateTime.parse(visitedAt) : LocalDateTime.now();

		VisitResponse response = visitService.createVisitManual(userId, placeName, address, latitude, longitude,
				dateTime, photoUrl);
		return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.created(response));
	}

	/**
	 * 내 방문 기록 조회
	 */
	@GetMapping
	public ResponseEntity<ApiResponse<List<VisitResponse>>> getVisits(@RequestParam Long userId) {
		return ResponseEntity.ok(ApiResponse.ok(visitService.getVisits(userId)));
	}

	/**
	 * 지도용 방문 기록 (좌표)
	 */
	@GetMapping("/map")
	public ResponseEntity<ApiResponse<List<VisitMapResponse>>> getVisitsMap(@RequestParam Long userId) {
		return ResponseEntity.ok(ApiResponse.ok(visitService.getVisitsForMap(userId)));
	}

	/**
	 * 방문 통계
	 */
	@GetMapping("/stats")
	public ResponseEntity<ApiResponse<VisitStatsResponse>> getStats(@RequestParam Long userId) {
		return ResponseEntity.ok(ApiResponse.ok(visitService.getStats(userId)));
	}
}
