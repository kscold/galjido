package com.galjido.domain.taste.controller;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.galjido.domain.taste.dto.TasteProfileResponse;
import com.galjido.domain.taste.service.TasteProfileService;
import com.galjido.global.error.ApiResponse;

@RestController
@RequestMapping("/api/profile")
public class TasteProfileController {

	private final TasteProfileService tasteProfileService;

	public TasteProfileController(TasteProfileService tasteProfileService) {
		this.tasteProfileService = tasteProfileService;
	}

	@GetMapping("/taste")
	public ResponseEntity<ApiResponse<TasteProfileResponse>> getTasteProfile(@RequestParam Long userId) {
		return ResponseEntity.ok(ApiResponse.ok(tasteProfileService.getTasteProfile(userId)));
	}

	@PostMapping("/taste/refresh")
	public ResponseEntity<ApiResponse<TasteProfileResponse>> refreshTasteProfile(@RequestParam Long userId) {
		return ResponseEntity.ok(ApiResponse.ok(tasteProfileService.refreshTasteProfile(userId)));
	}
}
