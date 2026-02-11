package com.galjido.global.error;

import com.fasterxml.jackson.annotation.JsonInclude;

@JsonInclude(JsonInclude.Include.NON_NULL)
public record ApiResponse<T>(int status, String message, T data) {
	public static <T> ApiResponse<T> ok(T data) {
		return new ApiResponse<>(200, "success", data);
	}

	public static <T> ApiResponse<T> created(T data) {
		return new ApiResponse<>(201, "created", data);
	}

	public static ApiResponse<Void> error(int status, String message) {
		return new ApiResponse<>(status, message, null);
	}
}
