package com.galjido.domain.visit.entity;

import java.time.LocalDateTime;
import java.util.Map;

import jakarta.persistence.*;

import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import com.galjido.domain.user.entity.User;

@Entity
@Table(name = "visits")
public class Visit {

	@Id
	@GeneratedValue(strategy = GenerationType.IDENTITY)
	private Long id;

	@ManyToOne(fetch = FetchType.LAZY)
	@JoinColumn(name = "user_id")
	private User user;

	@Column(name = "place_name", length = 255)
	private String placeName;

	@Column(length = 500)
	private String address;

	@Column
	private Double latitude;

	@Column
	private Double longitude;

	@Column(name = "visited_at")
	private LocalDateTime visitedAt;

	@Column(name = "photo_url", length = 500)
	private String photoUrl;

	@Column(name = "food_type", length = 100)
	private String foodType;

	@Column(length = 100)
	private String atmosphere;

	@Column(name = "price_range", length = 50)
	private String priceRange;

	@Column(name = "satisfaction_score")
	private Double satisfactionScore;

	@JdbcTypeCode(SqlTypes.JSON)
	@Column(name = "ai_analysis", columnDefinition = "jsonb")
	private Map<String, Object> aiAnalysis;

	@Column(name = "created_at")
	private LocalDateTime createdAt;

	protected Visit() {
	}

	public Visit(User user, String placeName, String address, Double latitude, Double longitude,
			LocalDateTime visitedAt, String photoUrl) {
		this.user = user;
		this.placeName = placeName;
		this.address = address;
		this.latitude = latitude;
		this.longitude = longitude;
		this.visitedAt = visitedAt;
		this.photoUrl = photoUrl;
		this.createdAt = LocalDateTime.now();
	}

	// Getters
	public Long getId() {
		return id;
	}
	public User getUser() {
		return user;
	}
	public String getPlaceName() {
		return placeName;
	}
	public String getAddress() {
		return address;
	}
	public Double getLatitude() {
		return latitude;
	}
	public Double getLongitude() {
		return longitude;
	}
	public LocalDateTime getVisitedAt() {
		return visitedAt;
	}
	public String getPhotoUrl() {
		return photoUrl;
	}
	public String getFoodType() {
		return foodType;
	}
	public String getAtmosphere() {
		return atmosphere;
	}
	public String getPriceRange() {
		return priceRange;
	}
	public Double getSatisfactionScore() {
		return satisfactionScore;
	}
	public Map<String, Object> getAiAnalysis() {
		return aiAnalysis;
	}
	public LocalDateTime getCreatedAt() {
		return createdAt;
	}

	// AI 분석 결과 업데이트
	public void updateAiAnalysis(String foodType, String atmosphere, String priceRange, Double satisfactionScore,
			Map<String, Object> aiAnalysis) {
		this.foodType = foodType;
		this.atmosphere = atmosphere;
		this.priceRange = priceRange;
		this.satisfactionScore = satisfactionScore;
		this.aiAnalysis = aiAnalysis;
	}

	public void updatePlaceInfo(String placeName, String address) {
		this.placeName = placeName;
		this.address = address;
	}

	@PrePersist
	protected void onCreate() {
		this.createdAt = LocalDateTime.now();
	}
}
