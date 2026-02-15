package com.galjido.domain.recommend.controller;

import jakarta.validation.Valid;

import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.web.bind.annotation.*;

import com.galjido.domain.recommend.dto.RecommendDto;
import com.galjido.domain.recommend.service.RecommendService;
import com.galjido.global.security.CustomUserDetails;
import com.galjido.global.util.ApiResponse;

import lombok.RequiredArgsConstructor;

@RestController
@RequestMapping("/api/recommend")
@RequiredArgsConstructor
public class RecommendController {

	private final RecommendService recommendService;

	/**
	 * AI 맞춤 추천
	 */
	@PostMapping
	public ApiResponse<RecommendDto.RecommendResponse> getRecommendations(
			@AuthenticationPrincipal CustomUserDetails userDetails,
			@Valid @RequestBody RecommendDto.RecommendRequest request) {
		try {
			RecommendDto.RecommendResponse response = recommendService.getRecommendations(userDetails.getId(),
					request);
			return ApiResponse.success(response, "AI 추천이 완료되었습니다");
		} catch (Exception e) {
			return ApiResponse.error(500, "추천 생성 중 오류가 발생했습니다: " + e.getMessage());
		}
	}

	/**
	 * 게스트 추천 (로그인 불필요, 방문 기록 제외 없이)
	 */
	@PostMapping("/guest")
	public ApiResponse<RecommendDto.RecommendResponse> getGuestRecommendations(
			@Valid @RequestBody RecommendDto.RecommendRequest request) {
		try {
			RecommendDto.RecommendResponse response = recommendService.getGuestRecommendations(request);
			return ApiResponse.success(response, "게스트 AI 추천이 완료되었습니다");
		} catch (Exception e) {
			return ApiResponse.error(500, "추천 생성 중 오류가 발생했습니다: " + e.getMessage());
		}
	}

	/**
	 * 그룹 추천
	 */
	@PostMapping("/group")
	public ApiResponse<RecommendDto.RecommendResponse> getGroupRecommendations(
			@Valid @RequestBody RecommendDto.GroupRecommendRequest request) {
		try {
			RecommendDto.RecommendResponse response = recommendService.getGroupRecommendations(request);
			return ApiResponse.success(response, "그룹 추천이 완료되었습니다");
		} catch (Exception e) {
			return ApiResponse.error(500, "추천 생성 중 오류가 발생했습니다: " + e.getMessage());
		}
	}
}
