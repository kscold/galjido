package com.galjido.domain.admin.controller;

import jakarta.validation.Valid;

import org.springframework.web.bind.annotation.*;

import com.galjido.domain.admin.dto.AdminDto;
import com.galjido.domain.admin.service.AdminService;
import com.galjido.global.util.ApiResponse;

@RestController
@RequestMapping("/api/admin")
public class AdminAuthController {

	private final AdminService adminService;

	public AdminAuthController(AdminService adminService) {
		this.adminService = adminService;
	}

	/**
	 * 어드민 로그인
	 */
	@PostMapping("/login")
	public ApiResponse<AdminDto.LoginResponse> login(@Valid @RequestBody AdminDto.LoginRequest request) {
		AdminDto.LoginResponse response = adminService.login(request);
		return ApiResponse.success(response, "로그인 성공");
	}
}
