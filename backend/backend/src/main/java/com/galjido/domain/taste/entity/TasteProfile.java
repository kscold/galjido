package com.galjido.domain.taste.entity;

import java.time.LocalDateTime;
import java.util.Map;

import jakarta.persistence.*;

import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import com.galjido.domain.user.entity.User;

@Entity
@Table(name = "taste_profiles")
public class TasteProfile {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	@OneToOne(fetch = FetchType.LAZY)
	@JoinColumn(name = "user_id", unique = true)
	private User user;

	@JdbcTypeCode(SqlTypes.JSON)
	@Column(name = "food_preferences", columnDefinition = "jsonb")
	private Map<String, Double> foodPreferences;

	@JdbcTypeCode(SqlTypes.JSON)
	@Column(name = "atmosphere_preferences", columnDefinition = "jsonb")
	private Map<String, Double> atmospherePreferences;

	@JdbcTypeCode(SqlTypes.JSON)
	@Column(name = "price_range", columnDefinition = "jsonb")
	private Map<String, Integer> priceRange;

	@JdbcTypeCode(SqlTypes.JSON)
	@Column(name = "active_areas", columnDefinition = "jsonb")
	private Map<String, Double> activeAreas;

	@Column(name = "updated_at")
	private LocalDateTime updatedAt;

	protected TasteProfile() {
	}

	public TasteProfile(User user) {
		this.user = user;
		this.updatedAt = LocalDateTime.now();
	}

	// Getters
	public Long getId() {
		return id;
	}
	public User getUser() {
		return user;
	}
	public Map<String, Double> getFoodPreferences() {
		return foodPreferences;
	}
	public Map<String, Double> getAtmospherePreferences() {
		return atmospherePreferences;
	}
	public Map<String, Integer> getPriceRange() {
		return priceRange;
	}
	public Map<String, Double> getActiveAreas() {
		return activeAreas;
	}
	public LocalDateTime getUpdatedAt() {
		return updatedAt;
	}

	public void updatePreferences(Map<String, Double> foodPreferences, Map<String, Double> atmospherePreferences,
			Map<String, Integer> priceRange, Map<String, Double> activeAreas) {
		this.foodPreferences = foodPreferences;
		this.atmospherePreferences = atmospherePreferences;
		this.priceRange = priceRange;
		this.activeAreas = activeAreas;
		this.updatedAt = LocalDateTime.now();
	}

	@PreUpdate
	protected void onUpdate() {
		this.updatedAt = LocalDateTime.now();
	}

	@PrePersist
	protected void onCreate() {
		this.updatedAt = LocalDateTime.now();
	}
}
