package com.galjido.domain.user.entity;

import java.time.LocalDateTime;

import jakarta.persistence.*;

@Entity
@Table(name = "users")
public class User {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	@Column(unique = true, nullable = false, length = 255)
	private String email;

	@Column(length = 100)
	private String name;

	@Enumerated(EnumType.STRING)
	@Column(nullable = false, length = 20)
	private UserRole role;

	@Column(length = 50)
	private String provider; // "local", "kakao", "google"

	@Column(name = "provider_id", length = 255)
	private String providerId; // 소셜 로그인 제공자의 사용자 ID

	@Column(name = "created_at")
	private LocalDateTime createdAt;

	protected User() {
	}

	// 로컬 회원가입용 생성자
	public User(String email, String name) {
		this.email = email;
		this.name = name;
		this.role = UserRole.USER;
		this.provider = "local";
		this.createdAt = LocalDateTime.now();
	}

	// 소셜 로그인용 생성자
	public User(String email, String name, String provider, String providerId) {
		this.email = email;
		this.name = name;
		this.role = UserRole.USER;
		this.provider = provider;
		this.providerId = providerId;
		this.createdAt = LocalDateTime.now();
	}

	public Long getId() {
		return id;
	}

	public String getEmail() {
		return email;
	}

	public String getName() {
		return name;
	}

	public UserRole getRole() {
		return role;
	}

	public String getProvider() {
		return provider;
	}

	public String getProviderId() {
		return providerId;
	}

	public LocalDateTime getCreatedAt() {
		return createdAt;
	}

	public void updateName(String name) {
		this.name = name;
	}

	public void updateRole(UserRole role) {
		this.role = role;
	}

	@PrePersist
	protected void onCreate() {
		this.createdAt = LocalDateTime.now();
		if (this.role == null) {
			this.role = UserRole.USER;
		}
		if (this.provider == null) {
			this.provider = "local";
		}
	}
}
