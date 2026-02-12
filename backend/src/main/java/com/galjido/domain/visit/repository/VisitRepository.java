package com.galjido.domain.visit.repository;

import java.time.LocalDateTime;
import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.galjido.domain.visit.entity.Visit;

public interface VisitRepository extends JpaRepository<Visit, Long> {
	List<Visit> findByUserIdOrderByVisitedAtDesc(Long userId);

	List<Visit> findByUserId(Long userId);

	long countByUserId(Long userId);

	List<Visit> findByUserIdAndVisitedAtBetween(Long userId, LocalDateTime start, LocalDateTime end);

	@Query("SELECT v FROM Visit v WHERE v.user.id = :userId "
			+ "AND SQRT(POWER(v.latitude - :lat, 2) + POWER(v.longitude - :lng, 2)) * 111 < :radiusKm")
	List<Visit> findNearbyVisits(@Param("userId") Long userId, @Param("lat") Double latitude,
			@Param("lng") Double longitude, @Param("radiusKm") Double radiusKm);

	@Query("SELECT v.placeName FROM Visit v WHERE v.user.id = :userId")
	List<String> findVisitedPlaceNamesByUserId(@Param("userId") Long userId);

	@Query("SELECT DISTINCT v.placeName FROM Visit v WHERE v.user.id IN :userIds")
	List<String> findVisitedPlaceNamesByUserIds(@Param("userIds") List<Long> userIds);
}
