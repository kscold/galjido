package com.galjido.infra.weather;

import java.io.IOException;
import java.time.LocalTime;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

import okhttp3.OkHttpClient;
import okhttp3.Request;
import okhttp3.Response;

@Service
public class WeatherService {

	private static final String OWM_URL = "https://api.openweathermap.org/data/2.5/weather?lat=%f&lon=%f&appid=%s&units=metric&lang=kr";

	private final OkHttpClient client;
	private final ObjectMapper objectMapper;
	private final String apiKey;

	public WeatherService(@Value("${openweathermap.api-key:}") String apiKey) {
		this.apiKey = apiKey;
		this.client = new OkHttpClient();
		this.objectMapper = new ObjectMapper();
	}

	/**
	 * 현재 날씨 조회 - OpenWeatherMap API 호출 API 키가 없거나 호출 실패 시 "알 수 없음" 반환
	 */
	public String getCurrentWeather(double latitude, double longitude) {
		if (apiKey == null || apiKey.isBlank()) {
			return "맑음"; // API 키 미설정 시 기본값
		}

		try {
			String url = String.format(OWM_URL, latitude, longitude, apiKey);
			Request request = new Request.Builder().url(url).get().build();

			try (Response response = client.newCall(request).execute()) {
				if (!response.isSuccessful() || response.body() == null) {
					return "알 수 없음";
				}

				JsonNode root = objectMapper.readTree(response.body().string());
				int weatherId = root.path("weather").get(0).path("id").asInt();
				return convertWeatherCode(weatherId);
			}
		} catch (IOException e) {
			System.err.println("날씨 API 호출 실패: " + e.getMessage());
			return "알 수 없음";
		}
	}

	/**
	 * OpenWeatherMap 날씨 코드 → 한국어 변환 https://openweathermap.org/weather-conditions
	 */
	private String convertWeatherCode(int weatherId) {
		if (weatherId == 800) {
			return "맑음";
		} else if (weatherId >= 801 && weatherId <= 804) {
			return "흐림";
		} else if (weatherId >= 300 && weatherId < 400) {
			return "이슬비";
		} else if (weatherId >= 500 && weatherId < 600) {
			return "비";
		} else if (weatherId >= 600 && weatherId < 700) {
			return "눈";
		} else if (weatherId >= 200 && weatherId < 300) {
			return "천둥번개";
		} else if (weatherId >= 700 && weatherId < 800) {
			return "안개";
		} else {
			return "흐림";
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
