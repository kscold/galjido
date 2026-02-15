package com.galjido.domain.visit.entity;

import java.time.LocalDateTime;
import java.util.Map;

import jakarta.persistence.*;

import org.hibernate.annotations.JdbcTypeCode;
import org.hibernate.type.SqlTypes;

import com.galjido.domain.user.entity.User;

import lombok.AccessLevel;
import lombok.Builder;
import lombok.Getter;
import lombok.NoArgsConstructor;

@Entity
@Table(name = "visits")
@Getter
@NoArgsConstructor(access = AccessLevel.PROTECTED)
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

	@Builder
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
