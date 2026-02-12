package com.galjido.domain.taste.controller;

import org.springframework.web.bind.annotation.*;

import com.galjido.domain.taste.entity.TasteProfile;
import com.galjido.domain.taste.service.TasteProfileService;
import com.galjido.domain.user.dto.UserDto;
import com.galjido.domain.user.service.UserService;
import com.galjido.global.util.ApiResponse;

@RestController
@RequestMapping("/api/profile")
public class TasteProfileController {

	private final TasteProfileService tasteProfileService;
	private final UserService userService;

	public TasteProfileController(TasteProfileService tasteProfileService, UserService userService) {
		this.tasteProfileService = tasteProfileService;
		this.userService = userService;
	}

	/**
	 * 사용자 프로필 조회 (기본 정보 + 취향 프로필 + 방문 횟수)
	 */
	@GetMapping
	public ApiResponse<UserDto.UserProfileResponse> getUserProfile(@RequestParam Long userId) {
		UserDto.UserProfileResponse profile = userService.getUserProfile(userId);
		return ApiResponse.success(profile);
	}

	/**
	 * 내 취향 프로필 조회
	 */
	@GetMapping("/taste")
	public ApiResponse<TasteProfile> getMyTasteProfile(@RequestParam Long userId) {
		TasteProfile profile = tasteProfileService.getOrCreateTasteProfile(userId);
		return ApiResponse.success(profile);
	}

	/**
	 * 취향 프로필 갱신
	 */
	@PostMapping("/taste/update")
	public ApiResponse<TasteProfile> updateTasteProfile(@RequestParam Long userId) {
		try {
			TasteProfile profile = tasteProfileService.updateTasteProfile(userId);
			return ApiResponse.success(profile, "취향 프로필이 갱신되었습니다");
		} catch (Exception e) {
			return ApiResponse.error(500, "취향 프로필 갱신 중 오류가 발생했습니다: " + e.getMessage());
		}
	}
}
