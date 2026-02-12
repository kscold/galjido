package com.galjido.domain.admin.service;

import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.galjido.domain.admin.dto.AdminDto;
import com.galjido.domain.admin.entity.Admin;
import com.galjido.domain.admin.repository.AdminRepository;
import com.galjido.global.error.BusinessException;
import com.galjido.global.security.JwtTokenProvider;

@Service
@Transactional(readOnly = true)
public class AdminService {

	private final AdminRepository adminRepository;
	private final PasswordEncoder passwordEncoder;
	private final JwtTokenProvider jwtTokenProvider;

	public AdminService(AdminRepository adminRepository, PasswordEncoder passwordEncoder,
			JwtTokenProvider jwtTokenProvider) {
		this.adminRepository = adminRepository;
		this.passwordEncoder = passwordEncoder;
		this.jwtTokenProvider = jwtTokenProvider;
	}

	/**
	 * 어드민 로그인 (로컬 인증)
	 */
	public AdminDto.LoginResponse login(AdminDto.LoginRequest request) {
		Admin admin = adminRepository.findByUsername(request.username())
				.orElseThrow(() -> BusinessException.unauthorized("아이디 또는 비밀번호가 일치하지 않습니다."));

		if (!passwordEncoder.matches(request.password(), admin.getPassword())) {
			throw BusinessException.unauthorized("아이디 또는 비밀번호가 일치하지 않습니다.");
		}

		// JWT 토큰 생성 (어드민 ID를 음수로 저장하여 일반 사용자와 구분)
		String token = jwtTokenProvider.createToken(-admin.getId(), admin.getUsername(), "ADMIN");

		return new AdminDto.LoginResponse(token, admin.getUsername());
	}

	/**
	 * 어드민 생성 (초기 세팅용)
	 */
	@Transactional
	public AdminDto.AdminResponse createAdmin(String username, String password) {
		if (adminRepository.existsByUsername(username)) {
			throw BusinessException.conflict("이미 존재하는 아이디입니다.");
		}

		String encodedPassword = passwordEncoder.encode(password);
		Admin admin = new Admin(username, encodedPassword);
		adminRepository.save(admin);

		return AdminDto.AdminResponse.from(admin);
	}
}
