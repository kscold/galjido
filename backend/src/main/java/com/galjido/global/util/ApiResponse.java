package com.galjido.global.util;

public record ApiResponse<T>(int status, T data, String message) {
	public static <T> ApiResponse<T> success(T data) {
		return new ApiResponse<>(200, data, "Success");
	}

	public static <T> ApiResponse<T> success(T data, String message) {
		return new ApiResponse<>(200, data, message);
	}

	public static <T> ApiResponse<T> ok(T data) {
		return new ApiResponse<>(200, data, "Success");
	}

	public static <T> ApiResponse<T> created(T data) {
		return new ApiResponse<>(201, data, "Created");
	}

	public static <T> ApiResponse<T> error(int status, String message) {
		return new ApiResponse<>(status, null, message);
	}
}
