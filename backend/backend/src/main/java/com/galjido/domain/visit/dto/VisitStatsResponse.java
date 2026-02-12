package com.galjido.domain.visit.dto;

import java.util.Map;

public record VisitStatsResponse(int totalVisits, Map<String, Long> foodTypeStats, Map<String, Long> areaStats) {
}
