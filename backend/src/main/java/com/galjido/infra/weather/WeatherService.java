package com.galjido.infra.weather;

import java.io.IOException;
import java.time.LocalTime;

import org.springframework.stereotype.Service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

import okhttp3.OkHttpClient;
import okhttp3.Request;
import okhttp3.Response;

@Service
public class WeatherService {

	private final OkHttpClient client;
	private final ObjectMapper objectMapper;

	public WeatherService() {
		this.client = new OkHttpClient();
		this.objectMapper = new ObjectMapper();
	}

	/**
	 * 현재 날씨 조회 (간단한 설명)
	 * 실제 프로덕션에서는 OpenWeatherMap API 키 필요
	 */
	public String getCurrentWeather(double latitude, double longitude) {
		try {
			// 간단한 판단 로직 (실제로는 API 호출)
			// TODO: OpenWeatherMap API 연동
			return "맑음"; // 기본값
		} catch (Exception e) {
			return "알 수 없음";
		}
	}

	/**
	 * 현재 시간대 판단
	 */
	public String getCurrentTimeOfDay() {
		LocalTime now = LocalTime.now();
		int hour = now.getHour();

		if (hour >= 6 && hour < 11) {
			return "아침";
		} else if (hour >= 11 && hour < 14) {
			return "점심";
		} else if (hour >= 14 && hour < 18) {
			return "오후";
		} else if (hour >= 18 && hour < 22) {
			return "저녁";
		} else {
			return "밤";
		}
	}
}
