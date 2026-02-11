package com.galjido.domain.user.dto;

import java.time.LocalDateTime;

import com.galjido.domain.user.entity.User;

public record UserResponse(Long id, String email, String name, LocalDateTime createdAt) {
	public static UserResponse from(User user) {
		return new UserResponse(user.getId(), user.getEmail(), user.getName(), user.getCreatedAt());
	}
}
