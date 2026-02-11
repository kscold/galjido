package com.galjido.domain.taste.repository;

import java.util.Optional;

import org.springframework.data.jpa.repository.JpaRepository;

import com.galjido.domain.taste.entity.TasteProfile;

public interface TasteProfileRepository extends JpaRepository<TasteProfile, Long> {
	Optional<TasteProfile> findByUserId(Long userId);
}
