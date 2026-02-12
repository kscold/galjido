package com.galjido.domain.admin.controller;

import java.util.HashMap;
import java.util.List;
import java.util.Map;

import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import com.galjido.domain.user.dto.UserDto;
import com.galjido.domain.user.entity.User;
import com.galjido.domain.user.repository.UserRepository;
import com.galjido.domain.visit.dto.VisitDto;
import com.galjido.domain.visit.entity.Visit;
import com.galjido.domain.visit.repository.VisitRepository;
import com.galjido.global.util.ApiResponse;

@RestController
@RequestMapping("/api/admin")
@PreAuthorize("hasRole('ADMIN')")
public class AdminManageController {

	private final UserRepository userRepository;
	private final VisitRepository visitRepository;

	public AdminManageController(UserRepository userRepository, VisitRepository visitRepository) {
		this.userRepository = userRepository;
		this.visitRepository = visitRepository;
	}

	/**
	 * 전체 사용자 목록 조회 (페이징)
	 */
	@GetMapping("/users")
	public ApiResponse<Page<UserDto.UserResponse>> getUsers(@RequestParam(defaultValue = "0") int page,
			@RequestParam(defaultValue = "20") int size) {
		Pageable pageable = PageRequest.of(page, size, Sort.by("createdAt").descending());
		Page<UserDto.UserResponse> users = userRepository.findAll(pageable).map(UserDto.UserResponse::from);
		return ApiResponse.success(users);
	}

	/**
	 * 특정 사용자 상세 조회
	 */
	@GetMapping("/users/{userId}")
	public ApiResponse<UserDto.UserResponse> getUser(@PathVariable Long userId) {
		User user = userRepository.findById(userId).orElseThrow(() -> new IllegalArgumentException("사용자를 찾을 수 없습니다"));
		return ApiResponse.success(UserDto.UserResponse.from(user));
	}

	/**
	 * 사용자 삭제
	 */
	@DeleteMapping("/users/{userId}")
	public ApiResponse<Void> deleteUser(@PathVariable Long userId) {
		User user = userRepository.findById(userId).orElseThrow(() -> new IllegalArgumentException("사용자를 찾을 수 없습니다"));
		userRepository.delete(user);
		return ApiResponse.success(null, "사용자가 삭제되었습니다");
	}

	/**
	 * 전체 방문 기록 조회 (페이징)
	 */
	@GetMapping("/visits")
	public ApiResponse<Page<VisitDto.VisitResponse>> getVisits(@RequestParam(defaultValue = "0") int page,
			@RequestParam(defaultValue = "20") int size) {
		Pageable pageable = PageRequest.of(page, size, Sort.by("visitedAt").descending());
		Page<VisitDto.VisitResponse> visits = visitRepository.findAll(pageable).map(VisitDto.VisitResponse::from);
		return ApiResponse.success(visits);
	}

	/**
	 * 방문 기록 삭제
	 */
	@DeleteMapping("/visits/{visitId}")
	public ApiResponse<Void> deleteVisit(@PathVariable Long visitId) {
		Visit visit = visitRepository.findById(visitId)
				.orElseThrow(() -> new IllegalArgumentException("방문 기록을 찾을 수 없습니다"));
		visitRepository.delete(visit);
		return ApiResponse.success(null, "방문 기록이 삭제되었습니다");
	}

	/**
	 * 전체 서비스 통계
	 */
	@GetMapping("/stats")
	public ApiResponse<Map<String, Object>> getStats() {
		Map<String, Object> stats = new HashMap<>();

		// 전체 사용자 수
		long totalUsers = userRepository.count();
		stats.put("totalUsers", totalUsers);

		// 전체 방문 기록 수
		long totalVisits = visitRepository.count();
		stats.put("totalVisits", totalVisits);

		// 최근 가입 사용자 10명
		List<UserDto.UserResponse> recentUsers = userRepository
				.findAll(PageRequest.of(0, 10, Sort.by("createdAt").descending())).stream()
				.map(UserDto.UserResponse::from).toList();
		stats.put("recentUsers", recentUsers);

		// 최근 방문 기록 10개
		List<VisitDto.VisitResponse> recentVisits = visitRepository
				.findAll(PageRequest.of(0, 10, Sort.by("visitedAt").descending())).stream()
				.map(VisitDto.VisitResponse::from).toList();
		stats.put("recentVisits", recentVisits);

		return ApiResponse.success(stats);
	}
}
