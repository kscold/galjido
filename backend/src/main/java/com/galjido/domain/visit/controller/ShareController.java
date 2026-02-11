package com.galjido.domain.visit.controller;

import java.util.List;

import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

import com.galjido.domain.visit.dto.VisitMapResponse;
import com.galjido.domain.visit.service.VisitService;
import com.galjido.global.error.ApiResponse;

@RestController
@RequestMapping("/api/share")
public class ShareController {

	private final VisitService visitService;

	public ShareController(VisitService visitService) {
		this.visitService = visitService;
	}

	@GetMapping("/{userId}")
	public ResponseEntity<ApiResponse<List<VisitMapResponse>>> getSharedMap(@PathVariable Long userId) {
		return ResponseEntity.ok(ApiResponse.ok(visitService.getVisitsForMap(userId)));
	}
}
