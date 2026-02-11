package com.galjido.domain.visit.repository;

import java.util.List;

import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

import com.galjido.domain.visit.entity.Visit;

public interface VisitRepository extends JpaRepository<Visit, Long> {

	List<Visit> findByUserIdOrderByVisitedAtDesc(Long userId);

	List<Visit> findByUserId(Long userId);

	// 반경 내 방문한 장소 조회 (PostGIS 대신 Haversine으로 계산)
	@Query("""
			SELECT v FROM Visit v
			WHERE v.user.id = :userId
			AND (6371 * acos(cos(radians(:lat)) * cos(radians(v.latitude))
			    * cos(radians(v.longitude) - radians(:lng))
			    + sin(radians(:lat)) * sin(radians(v.latitude)))) < :radiusKm
			""")
	List<Visit> findVisitsWithinRadius(@Param("userId") Long userId, @Param("lat") double lat, @Param("lng") double lng,
			@Param("radiusKm") double radiusKm);

	// 특정 유저가 방문한 장소명 목록
	@Query("SELECT DISTINCT v.placeName FROM Visit v WHERE v.user.id = :userId")
	List<String> findVisitedPlaceNamesByUserId(@Param("userId") Long userId);

	// 음식 타입별 방문 수
	@Query("SELECT v.foodType, COUNT(v) FROM Visit v WHERE v.user.id = :userId GROUP BY v.foodType")
	List<Object[]> countByFoodType(@Param("userId") Long userId);

	// 여러 유저의 방문 장소명 합산 (그룹 추천용)
	@Query("SELECT DISTINCT v.placeName FROM Visit v WHERE v.user.id IN :userIds")
	List<String> findVisitedPlaceNamesByUserIds(@Param("userIds") List<Long> userIds);
}
