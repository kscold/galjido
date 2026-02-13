package com.galjido.domain.guest.controller;

import jakarta.validation.Valid;

import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.core.userdetails.UserDetails;
import org.springframework.web.bind.annotation.*;

import com.galjido.domain.guest.dto.GuestDto;
import com.galjido.domain.guest.service.GuestAnalysisService;
import com.galjido.global.util.ApiResponse;

@RestController
@RequestMapping("/api/guest")
public class GuestController {

	private final GuestAnalysisService guestAnalysisService;

	public GuestController(GuestAnalysisService guestAnalysisService) {
		this.guestAnalysisService = guestAnalysisService;
	}

	/**
	 * 게스트 사진 분석 (로그인 불필요)
	 * AI 분석 결과만 반환, DB 저장 없음
	 */
	@PostMapping("/analyze")
	public ApiResponse<GuestDto.AnalyzeResponse> analyzePhotos(
			@Valid @RequestBody GuestDto.AnalyzeRequest request) {
		GuestDto.AnalyzeResponse response = guestAnalysisService.analyzePhotos(request);
		return ApiResponse.success(response, "사진 분석이 완료되었습니다");
	}

	/**
	 * 분석 결과 저장 (로그인 필요)
	 * 게스트 분석 결과를 DB에 방문 기록으로 저장
	 */
	@PostMapping("/save")
	public ApiResponse<GuestDto.SaveResponse> saveResults(
			@AuthenticationPrincipal UserDetails userDetails,
			@Valid @RequestBody GuestDto.SaveRequest request) {
		Long userId = Long.parseLong(userDetails.getUsername());
		GuestDto.SaveResponse response = guestAnalysisService.saveAsVisits(userId, request);
		return ApiResponse.created(response);
	}
}
