package com.galjido.domain.admin.dto;

import java.time.LocalDateTime;

import com.galjido.domain.admin.entity.Admin;

public class AdminDto {

	// Request
	public record LoginRequest(String username, String password) {
	}

	// Response
	public record LoginResponse(String token, String username) {
	}

	public record AdminResponse(Long id, String username, LocalDateTime createdAt) {
		public static AdminResponse from(Admin admin) {
			return new AdminResponse(admin.getId(), admin.getUsername(), admin.getCreatedAt());
		}
	}
}
