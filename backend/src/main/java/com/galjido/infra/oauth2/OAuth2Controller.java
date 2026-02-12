package com.galjido.infra.oauth2;

import org.springframework.web.bind.annotation.*;

import com.galjido.global.util.ApiResponse;

@RestController
@RequestMapping("/api/oauth2")
public class OAuth2Controller {

	private final OAuth2Service oauth2Service;

	public OAuth2Controller(OAuth2Service oauth2Service) {
		this.oauth2Service = oauth2Service;
	}

	/**
	 * 카카오 로그인 콜백
	 */
	@GetMapping("/callback/kakao")
	public ApiResponse<String> kakaoCallback(@RequestParam String code) {
		try {
			String token = oauth2Service.loginWithKakao(code);
			return ApiResponse.success(token, "카카오 로그인 성공");
		} catch (Exception e) {
			return ApiResponse.error(500, "카카오 로그인 실패: " + e.getMessage());
		}
	}

	/**
	 * 구글 로그인 콜백
	 */
	@GetMapping("/callback/google")
	public ApiResponse<String> googleCallback(@RequestParam String code) {
		try {
			String token = oauth2Service.loginWithGoogle(code);
			return ApiResponse.success(token, "구글 로그인 성공");
		} catch (Exception e) {
			return ApiResponse.error(500, "구글 로그인 실패: " + e.getMessage());
		}
	}
}
