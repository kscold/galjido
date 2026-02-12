package com.galjido.domain.visit.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.galjido.domain.visit.dto.VisitDto;
import com.galjido.domain.visit.service.VisitService;
import com.galjido.global.util.ApiResponse;

@RestController
@RequestMapping("/api/share")
public class ShareController {

	private final VisitService visitService;

	public ShareController(VisitService visitService) {
		this.visitService = visitService;
	}

	/**
	 * 공유 맛집 지도 조회 (다른 사용자의 방문 기록 조회)
	 */
	@GetMapping("/{userId}")
	public ApiResponse<List<VisitDto.VisitResponse>> getSharedVisits(@PathVariable Long userId) {
		List<VisitDto.VisitResponse> visits = visitService.getMyVisits(userId);
		return ApiResponse.success(visits, "공유 맛집 지도를 조회했습니다");
	}
}
