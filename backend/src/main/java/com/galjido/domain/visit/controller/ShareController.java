package com.galjido.domain.visit.controller;

import java.util.List;

import org.springframework.web.bind.annotation.*;

import com.galjido.domain.visit.dto.VisitDto;
import com.galjido.domain.visit.service.ShareService;
import com.galjido.domain.visit.service.VisitService;
import com.galjido.global.util.ApiResponse;

@RestController
@RequestMapping("/api/share")
public class ShareController {

	private final VisitService visitService;
	private final ShareService shareService;

	public ShareController(VisitService visitService, ShareService shareService) {
		this.visitService = visitService;
		this.shareService = shareService;
	}

	/**
	 * 공유 맛집 지도 조회 (다른 사용자의 방문 기록 조회)
	 */
	@GetMapping("/{userId}")
	public ApiResponse<List<VisitDto.VisitResponse>> getSharedVisits(@PathVariable Long userId) {
		List<VisitDto.VisitResponse> visits = visitService.getMyVisits(userId);
		return ApiResponse.success(visits, "공유 맛집 지도를 조회했습니다");
	}

	/**
	 * 공유 카드 이미지 생성 (DALL-E)
	 */
	@PostMapping("/card")
	public ApiResponse<String> generateShareCard(@RequestParam Long userId) {
		try {
			String imageUrl = shareService.generateShareCard(userId);
			return ApiResponse.success(imageUrl, "공유 카드가 생성되었습니다");
		} catch (Exception e) {
			return ApiResponse.error(500, "공유 카드 생성 중 오류가 발생했습니다: " + e.getMessage());
		}
	}
}
