package com.galjido.domain.user.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.galjido.domain.taste.entity.TasteProfile;
import com.galjido.domain.taste.repository.TasteProfileRepository;
import com.galjido.domain.user.dto.UserDto;
import com.galjido.domain.user.entity.User;
import com.galjido.domain.user.repository.UserRepository;
import com.galjido.domain.visit.repository.VisitRepository;
import com.galjido.global.error.BusinessException;

@Service
@Transactional(readOnly = true)
public class UserService {

	private final UserRepository userRepository;
	private final TasteProfileRepository tasteProfileRepository;
	private final VisitRepository visitRepository;

	public UserService(UserRepository userRepository, TasteProfileRepository tasteProfileRepository,
			VisitRepository visitRepository) {
		this.userRepository = userRepository;
		this.tasteProfileRepository = tasteProfileRepository;
		this.visitRepository = visitRepository;
	}

	@Transactional
	public UserDto.UserResponse register(UserDto.RegisterRequest request) {
		if (userRepository.existsByEmail(request.email())) {
			throw BusinessException.conflict("이미 존재하는 이메일입니다: " + request.email());
		}

		User user = new User(request.email(), request.name());
		userRepository.save(user);

		// 취향 프로필도 함께 생성
		TasteProfile tasteProfile = new TasteProfile(user);
		tasteProfileRepository.save(tasteProfile);

		return UserDto.UserResponse.from(user);
	}

	public UserDto.UserResponse login(UserDto.LoginRequest request) {
		User user = userRepository.findByEmail(request.email())
				.orElseThrow(() -> BusinessException.notFound("사용자를 찾을 수 없습니다: " + request.email()));
		return UserDto.UserResponse.from(user);
	}

	public UserDto.UserResponse findById(Long userId) {
		User user = userRepository.findById(userId).orElseThrow(() -> BusinessException.notFound("사용자를 찾을 수 없습니다."));
		return UserDto.UserResponse.from(user);
	}

	/**
	 * 사용자 전체 프로필 조회 (기본 정보 + 취향 프로필 + 방문 횟수)
	 */
	public UserDto.UserProfileResponse getUserProfile(Long userId) {
		User user = userRepository.findById(userId).orElseThrow(() -> BusinessException.notFound("사용자를 찾을 수 없습니다."));

		TasteProfile tasteProfile = tasteProfileRepository.findByUserId(userId).orElse(null);
		int visitCount = (int) visitRepository.countByUserId(userId);

		return new UserDto.UserProfileResponse(UserDto.UserResponse.from(user), tasteProfile, visitCount);
	}
}
