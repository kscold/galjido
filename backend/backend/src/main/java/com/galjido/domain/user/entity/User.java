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

	@Column(name = "created_at")
	private LocalDateTime createdAt;

	protected User() {
	}

	public User(String email, String name) {
		this.email = email;
		this.name = name;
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
	public LocalDateTime getCreatedAt() {
		return createdAt;
	}

	public void updateName(String name) {
		this.name = name;
	}

	@PrePersist
	protected void onCreate() {
		this.createdAt = LocalDateTime.now();
	}
}
