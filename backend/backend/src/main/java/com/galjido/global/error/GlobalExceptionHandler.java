package com.galjido.global.error;

import java.util.Map;

import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;

@RestControllerAdvice
public class GlobalExceptionHandler {

	@ExceptionHandler(IllegalArgumentException.class)
	public ResponseEntity<Map<String, Object>> handleIllegalArgument(IllegalArgumentException e) {
		return ResponseEntity.badRequest()
				.body(Map.of("status", HttpStatus.BAD_REQUEST.value(), "message", e.getMessage()));
	}

	@ExceptionHandler(IllegalStateException.class)
	public ResponseEntity<Map<String, Object>> handleIllegalState(IllegalStateException e) {
		return ResponseEntity.status(HttpStatus.CONFLICT)
				.body(Map.of("status", HttpStatus.CONFLICT.value(), "message", e.getMessage()));
	}

	@ExceptionHandler(Exception.class)
	public ResponseEntity<Map<String, Object>> handleGenericException(Exception e) {
		return ResponseEntity.status(HttpStatus.INTERNAL_SERVER_ERROR).body(Map.of("status",
				HttpStatus.INTERNAL_SERVER_ERROR.value(), "message", "서버 내부 오류가 발생했습니다.", "detail", e.getMessage()));
	}
}
