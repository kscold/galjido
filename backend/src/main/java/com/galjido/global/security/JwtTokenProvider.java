package com.galjido.global.security;

import java.util.Date;

import javax.crypto.SecretKey;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Component;

import io.jsonwebtoken.Claims;
import io.jsonwebtoken.Jwts;
import io.jsonwebtoken.security.Keys;

@Component
public class JwtTokenProvider {

	private final SecretKey secretKey;
	private final long tokenValidityInMilliseconds;

	public JwtTokenProvider(@Value("${jwt.secret}") String secret,
			@Value("${jwt.token-validity-in-seconds}") long tokenValidityInSeconds) {
		this.secretKey = Keys.hmacShaKeyFor(secret.getBytes());
		this.tokenValidityInMilliseconds = tokenValidityInSeconds * 1000;
	}

	/**
	 * JWT 토큰 생성
	 */
	public String createToken(Long userId, String email, String role) {
		Date now = new Date();
		Date validity = new Date(now.getTime() + tokenValidityInMilliseconds);

		return Jwts.builder().subject(String.valueOf(userId)).claim("email", email).claim("role", role).issuedAt(now)
				.expiration(validity).signWith(secretKey).compact();
	}

	/**
	 * 토큰에서 사용자 ID 추출
	 */
	public Long getUserId(String token) {
		return Long.parseLong(getClaims(token).getSubject());
	}

	/**
	 * 토큰에서 이메일 추출
	 */
	public String getEmail(String token) {
		return getClaims(token).get("email", String.class);
	}

	/**
	 * 토큰에서 역할 추출
	 */
	public String getRole(String token) {
		return getClaims(token).get("role", String.class);
	}

	/**
	 * 토큰 유효성 검증
	 */
	public boolean validateToken(String token) {
		try {
			getClaims(token);
			return true;
		} catch (Exception e) {
			return false;
		}
	}

	/**
	 * 토큰에서 Claims 추출
	 */
	private Claims getClaims(String token) {
		return Jwts.parser().verifyWith(secretKey).build().parseSignedClaims(token).getPayload();
	}
}
