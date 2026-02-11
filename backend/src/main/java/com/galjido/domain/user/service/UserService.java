package com.galjido.domain.user.service;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.galjido.domain.taste.entity.TasteProfile;
import com.galjido.domain.taste.repository.TasteProfileRepository;
import com.galjido.domain.user.dto.LoginRequest;
import com.galjido.domain.user.dto.RegisterRequest;
import com.galjido.domain.user.dto.UserResponse;
import com.galjido.domain.user.entity.User;
import com.galjido.domain.user.repository.UserRepository;
import com.galjido.global.error.BusinessException;

@Service
@Transactional(readOnly = true)
public class UserService {

	private final UserRepository userRepository;
	private final TasteProfileRepository tasteProfileRepository;

	public UserService(UserRepository userRepository, TasteProfileRepository tasteProfileRepository) {
		this.userRepository = userRepository;
		this.tasteProfileRepository = tasteProfileRepository;
	}

	@Transactional
	public UserResponse register(RegisterRequest request) {
		if (userRepository.existsByEmail(request.email())) {
			throw BusinessException.conflict("이미 존재하는 이메일입니다: " + request.email());
		}

		User user = new User(request.email(), request.name());
		userRepository.save(user);

		// 취향 프로필도 함께 생성
		TasteProfile tasteProfile = new TasteProfile(user);
		tasteProfileRepository.save(tasteProfile);

		return UserResponse.from(user);
	}

	public UserResponse login(LoginRequest request) {
		User user = userRepository.findByEmail(request.email())
				.orElseThrow(() -> BusinessException.notFound("사용자를 찾을 수 없습니다: " + request.email()));
		return UserResponse.from(user);
	}

	public UserResponse findById(Long userId) {
		User user = userRepository.findById(userId).orElseThrow(() -> BusinessException.notFound("사용자를 찾을 수 없습니다."));
		return UserResponse.from(user);
	}
}
