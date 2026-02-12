package com.galjido.domain.user.controller;

import jakarta.validation.Valid;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.galjido.domain.user.dto.UserDto;
import com.galjido.domain.user.service.UserService;
import com.galjido.global.util.ApiResponse;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

	private final UserService userService;

	public AuthController(UserService userService) {
		this.userService = userService;
	}

	@PostMapping("/register")
	public ResponseEntity<ApiResponse<UserDto.UserResponse>> register(
			@Valid @RequestBody UserDto.RegisterRequest request) {
		UserDto.UserResponse response = userService.register(request);
		return ResponseEntity.status(HttpStatus.CREATED).body(ApiResponse.created(response));
	}

	@PostMapping("/login")
	public ResponseEntity<ApiResponse<UserDto.UserResponse>> login(@Valid @RequestBody UserDto.LoginRequest request) {
		UserDto.UserResponse response = userService.login(request);
		return ResponseEntity.ok(ApiResponse.ok(response));
	}
}
