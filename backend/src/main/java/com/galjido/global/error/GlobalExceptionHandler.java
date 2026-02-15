package com.galjido.global.error;

import java.util.HashMap;
import java.util.Map;

import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.core.env.Environment;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class GlobalExceptionHandler {

	private static final Logger logger = LoggerFactory.getLogger(GlobalExceptionHandler.class);
	private final Environment environment;

	public GlobalExceptionHandler(Environment environment) {
		this.environment = environment;
	}

	@ExceptionHandler(IllegalArgumentException.class)
	public ResponseEntity<Map<String, Object>> handleIllegalArgument(IllegalArgumentException e) {
		logger.warn("IllegalArgumentException: {}", e.getMessage());
		return ResponseEntity.badRequest()
				.body(Map.of("status", HttpStatus.BAD_REQUEST.value(), "message", e.getMessage()));
	}

	@ExceptionHandler(IllegalStateException.class)
	public ResponseEntity<Map<String, Object>> handleIllegalState(IllegalStateException e) {
		logger.warn("IllegalStateException: {}", e.getMessage());
		return ResponseEntity.status(HttpStatus.CONFLICT)
				.body(Map.of("status", HttpStatus.CONFLICT.value(), "message", e.getMessage()));
	}

	@ExceptionHandler(Exception.class)
	public ResponseEntity<Map<String, Object>> handleGenericException(Exception e) {
		logger.error("Unhandled exception", e);

		Map<String, Object> response = new HashMap<>();
		response.put("status", HttpStatus.INTERNAL_SERVER_ERROR.value());
		response.put("message", "서버 내부 오류가 발생했습니다.");

		// 개발 환경에서만 상세 에러 정보 포함
		if (isDevelopment()) {
			response.put("detail", e.getMessage());
		}

		return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(response);
	}

	private boolean isDevelopment() {
		String profile = environment.getProperty("spring.profiles.active");
		return profile != null && profile.contains("local");
	}
}
