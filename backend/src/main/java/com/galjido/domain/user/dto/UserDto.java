package com.galjido.domain.user.dto;

import java.time.LocalDateTime;

import com.galjido.domain.taste.entity.TasteProfile;
import com.galjido.domain.user.entity.User;

public class UserDto {

	// Request
	public record RegisterRequest(String email, String name) {
	}

	public record LoginRequest(String email) {
	}

	// Response
	public record UserResponse(Long id, String email, String name, LocalDateTime createdAt) {
		public static UserResponse from(User user) {
			return new UserResponse(user.getId(), user.getEmail(), user.getName(), user.getCreatedAt());
		}
	}

	// 프로필 통합 응답
	public record UserProfileResponse(UserResponse user, TasteProfile tasteProfile, int visitCount) {
	}
}
