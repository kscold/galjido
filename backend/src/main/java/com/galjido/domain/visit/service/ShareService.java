package com.galjido.domain.visit.service;

import java.io.IOException;
import java.util.List;
import java.util.stream.Collectors;

import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import com.galjido.domain.user.entity.User;
import com.galjido.domain.user.repository.UserRepository;
import com.galjido.domain.visit.entity.Visit;
import com.galjido.domain.visit.repository.VisitRepository;
import com.galjido.infra.openai.OpenAiService;

@Service
@Transactional(readOnly = true)
public class ShareService {

	private final VisitRepository visitRepository;
	private final UserRepository userRepository;
	private final OpenAiService openAiService;

	public ShareService(VisitRepository visitRepository, UserRepository userRepository, OpenAiService openAiService) {
		this.visitRepository = visitRepository;
		this.userRepository = userRepository;
		this.openAiService = openAiService;
	}

	/**
	 * 공유 카드 이미지 생성 (DALL-E)
	 */
	public String generateShareCard(Long userId) throws IOException {
		User user = userRepository.findById(userId)
			.orElseThrow(() -> new IllegalArgumentException("사용자를 찾을 수 없습니다"));

		List<Visit> visits = visitRepository.findByUserId(userId);

		if (visits.isEmpty()) {
			throw new IllegalStateException("방문 기록이 없어 공유 카드를 생성할 수 없습니다");
		}

		// 상위 5개 장소 추출
		List<String> topPlaces = visits.stream()
			.limit(5)
			.map(Visit::getPlaceName)
			.collect(Collectors.toList());

		// DALL-E로 공유 카드 이미지 생성
		return openAiService.generateShareCardImage(user.getName(), visits.size(), topPlaces);
	}
}
