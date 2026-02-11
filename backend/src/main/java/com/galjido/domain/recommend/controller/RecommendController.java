package com.galjido.domain.recommend.controller;

import jakarta.validation.Valid;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.galjido.domain.recommend.dto.GroupRecommendRequest;
import com.galjido.domain.recommend.dto.RecommendRequest;
import com.galjido.domain.recommend.dto.RecommendResponse;
import com.galjido.domain.recommend.service.RecommendService;
import com.galjido.global.error.ApiResponse;

@RestController
@RequestMapping("/api/recommend")
public class RecommendController {

	private final RecommendService recommendService;

	public RecommendController(RecommendService recommendService) {
		this.recommendService = recommendService;
	}

	@PostMapping
	public ResponseEntity<ApiResponse<RecommendResponse>> recommend(@Valid @RequestBody RecommendRequest request) {
		return ResponseEntity.ok(ApiResponse.ok(recommendService.recommend(request)));
	}

	@PostMapping("/group")
	public ResponseEntity<ApiResponse<RecommendResponse>> groupRecommend(
			@Valid @RequestBody GroupRecommendRequest request) {
		return ResponseEntity.ok(ApiResponse.ok(recommendService.groupRecommend(request)));
	}
}
