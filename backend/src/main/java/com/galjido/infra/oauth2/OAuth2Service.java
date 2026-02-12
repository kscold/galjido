package com.galjido.infra.oauth2;

import java.io.IOException;
import java.util.Map;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.fasterxml.jackson.core.type.TypeReference;
import com.fasterxml.jackson.databind.ObjectMapper;
import com.galjido.domain.taste.entity.TasteProfile;
import com.galjido.domain.taste.repository.TasteProfileRepository;
import com.galjido.domain.user.entity.User;
import com.galjido.domain.user.repository.UserRepository;
import com.galjido.global.security.JwtTokenProvider;

import okhttp3.FormBody;
import okhttp3.OkHttpClient;
import okhttp3.Request;
import okhttp3.Response;

@Service
@Transactional
public class OAuth2Service {

	private final UserRepository userRepository;
	private final TasteProfileRepository tasteProfileRepository;
	private final JwtTokenProvider jwtTokenProvider;
	private final OkHttpClient httpClient;
	private final ObjectMapper objectMapper;

	@Value("${oauth2.kakao.client-id}")
	private String kakaoClientId;

	@Value("${oauth2.kakao.client-secret}")
	private String kakaoClientSecret;

	@Value("${oauth2.kakao.redirect-uri}")
	private String kakaoRedirectUri;

	@Value("${oauth2.google.client-id}")
	private String googleClientId;

	@Value("${oauth2.google.client-secret}")
	private String googleClientSecret;

	@Value("${oauth2.google.redirect-uri}")
	private String googleRedirectUri;

	public OAuth2Service(UserRepository userRepository, TasteProfileRepository tasteProfileRepository,
			JwtTokenProvider jwtTokenProvider, OkHttpClient httpClient, ObjectMapper objectMapper) {
		this.userRepository = userRepository;
		this.tasteProfileRepository = tasteProfileRepository;
		this.jwtTokenProvider = jwtTokenProvider;
		this.httpClient = httpClient;
		this.objectMapper = objectMapper;
	}

	/**
	 * 카카오 로그인 처리
	 */
	public String loginWithKakao(String code) throws IOException {
		// 1. 액세스 토큰 받기
		String accessToken = getKakaoAccessToken(code);

		// 2. 사용자 정보 받기
		Map<String, Object> userInfo = getKakaoUserInfo(accessToken);
		OAuth2UserInfo oAuth2UserInfo = new KakaoOAuth2UserInfo(userInfo);

		// 3. 사용자 처리 (신규 가입 또는 기존 사용자)
		User user = processOAuth2User(oAuth2UserInfo);

		// 4. JWT 토큰 생성
		return jwtTokenProvider.createToken(user.getId(), user.getEmail(), user.getRole().name());
	}

	/**
	 * 구글 로그인 처리
	 */
	public String loginWithGoogle(String code) throws IOException {
		// 1. 액세스 토큰 받기
		String accessToken = getGoogleAccessToken(code);

		// 2. 사용자 정보 받기
		Map<String, Object> userInfo = getGoogleUserInfo(accessToken);
		OAuth2UserInfo oAuth2UserInfo = new GoogleOAuth2UserInfo(userInfo);

		// 3. 사용자 처리 (신규 가입 또는 기존 사용자)
		User user = processOAuth2User(oAuth2UserInfo);

		// 4. JWT 토큰 생성
		return jwtTokenProvider.createToken(user.getId(), user.getEmail(), user.getRole().name());
	}

	/**
	 * OAuth2 사용자 처리 (신규 가입 또는 기존 사용자 반환)
	 */
	private User processOAuth2User(OAuth2UserInfo oAuth2UserInfo) {
		return userRepository.findByProviderAndProviderId(oAuth2UserInfo.getProvider(), oAuth2UserInfo.getProviderId())
				.orElseGet(() -> {
					// 신규 사용자 생성
					User newUser = new User(oAuth2UserInfo.getEmail(), oAuth2UserInfo.getName(),
							oAuth2UserInfo.getProvider(), oAuth2UserInfo.getProviderId());
					userRepository.save(newUser);

					// 취향 프로필 생성
					TasteProfile tasteProfile = new TasteProfile(newUser);
					tasteProfileRepository.save(tasteProfile);

					return newUser;
				});
	}

	// === 카카오 OAuth2 ===

	private String getKakaoAccessToken(String code) throws IOException {
		FormBody formBody = new FormBody.Builder().add("grant_type", "authorization_code")
				.add("client_id", kakaoClientId).add("client_secret", kakaoClientSecret)
				.add("redirect_uri", kakaoRedirectUri).add("code", code).build();

		Request request = new Request.Builder().url("https://kauth.kakao.com/oauth/token").post(formBody).build();

		try (Response response = httpClient.newCall(request).execute()) {
			if (!response.isSuccessful()) {
				throw new IOException("카카오 액세스 토큰 요청 실패: " + response);
			}

			Map<String, Object> responseBody = objectMapper.readValue(response.body().string(), new TypeReference<>() {
			});
			return (String) responseBody.get("access_token");
		}
	}

	private Map<String, Object> getKakaoUserInfo(String accessToken) throws IOException {
		Request request = new Request.Builder().url("https://kapi.kakao.com/v2/user/me")
				.addHeader("Authorization", "Bearer " + accessToken).build();

		try (Response response = httpClient.newCall(request).execute()) {
			if (!response.isSuccessful()) {
				throw new IOException("카카오 사용자 정보 요청 실패: " + response);
			}

			return objectMapper.readValue(response.body().string(), new TypeReference<>() {
			});
		}
	}

	// === 구글 OAuth2 ===

	private String getGoogleAccessToken(String code) throws IOException {
		FormBody formBody = new FormBody.Builder().add("grant_type", "authorization_code")
				.add("client_id", googleClientId).add("client_secret", googleClientSecret)
				.add("redirect_uri", googleRedirectUri).add("code", code).build();

		Request request = new Request.Builder().url("https://oauth2.googleapis.com/token").post(formBody).build();

		try (Response response = httpClient.newCall(request).execute()) {
			if (!response.isSuccessful()) {
				throw new IOException("구글 액세스 토큰 요청 실패: " + response);
			}

			Map<String, Object> responseBody = objectMapper.readValue(response.body().string(), new TypeReference<>() {
			});
			return (String) responseBody.get("access_token");
		}
	}

	private Map<String, Object> getGoogleUserInfo(String accessToken) throws IOException {
		Request request = new Request.Builder().url("https://www.googleapis.com/oauth2/v2/userinfo")
				.addHeader("Authorization", "Bearer " + accessToken).build();

		try (Response response = httpClient.newCall(request).execute()) {
			if (!response.isSuccessful()) {
				throw new IOException("구글 사용자 정보 요청 실패: " + response);
			}

			return objectMapper.readValue(response.body().string(), new TypeReference<>() {
			});
		}
	}
}
