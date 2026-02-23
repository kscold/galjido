package com.galjido.infra.kakaomap;

import java.io.IOException;
import java.util.ArrayList;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.concurrent.TimeUnit;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

import okhttp3.OkHttpClient;
import okhttp3.Request;
import okhttp3.Response;

@Service
public class KakaoMapService {

	private static final String REVERSE_GEO_URL = "https://dapi.kakao.com/v2/local/geo/coord2address.json";
	private static final String SEARCH_URL = "https://dapi.kakao.com/v2/local/search/keyword.json";

	private final OkHttpClient client;
	private final ObjectMapper objectMapper;
	private final String apiKey;

	public KakaoMapService(@Value("${kakao.rest-api-key}") String apiKey) {
		this.apiKey = apiKey;
		this.objectMapper = new ObjectMapper();
		this.client = new OkHttpClient.Builder().connectTimeout(10, TimeUnit.SECONDS).readTimeout(10, TimeUnit.SECONDS)
				.build();
	}

	/**
	 * Reverse Geocoding: 좌표 → 주소 + 장소명
	 */
	public Map<String, String> coord2Address(double latitude, double longitude) throws IOException {
		String url = String.format("%s?x=%f&y=%f", REVERSE_GEO_URL, longitude, latitude);

		Request request = new Request.Builder().url(url).addHeader("Authorization", "KakaoAK " + apiKey).get().build();

		try (Response response = client.newCall(request).execute()) {
			if (!response.isSuccessful()) {
				throw new IOException("카카오맵 API 호출 실패: " + response.code());
			}

			String body = response.body().string();
			JsonNode root = objectMapper.readTree(body);

			Map<String, String> result = new HashMap<>();

			// 주소 정보
			JsonNode documents = root.path("documents");
			if (documents.isArray() && documents.size() > 0) {
				JsonNode doc = documents.get(0);

				// 도로명 주소 우선, 없으면 지번 주소
				JsonNode roadAddress = doc.path("road_address");
				if (!roadAddress.isMissingNode()) {
					result.put("address", roadAddress.path("address_name").asText());
				} else {
					JsonNode address = doc.path("address");
					result.put("address", address.path("address_name").asText());
				}

				// 지역명 추출
				JsonNode address = doc.path("address");
				String region2 = address.path("region_2depth_name").asText();
				String region3 = address.path("region_3depth_name").asText();
				result.put("region", region2 + " " + region3);
			}

			return result;
		}
	}

	/**
	 * 장소 검색
	 */
	public List<Map<String, Object>> searchPlaces(String query, double latitude, double longitude, int radius)
			throws IOException {
		String url = String.format("%s?query=%s&x=%f&y=%f&radius=%d&size=15", SEARCH_URL, query, longitude, latitude,
				radius);

		Request request = new Request.Builder().url(url).addHeader("Authorization", "KakaoAK " + apiKey).get().build();

		try (Response response = client.newCall(request).execute()) {
			if (!response.isSuccessful()) {
				throw new IOException("카카오맵 검색 실패: " + response.code());
			}

			String body = response.body().string();
			JsonNode root = objectMapper.readTree(body);
			JsonNode documents = root.path("documents");

			List<Map<String, Object>> places = new ArrayList<>();
			for (JsonNode doc : documents) {
				Map<String, Object> place = new HashMap<>();
				place.put("placeName", doc.path("place_name").asText());
				place.put("address", doc.path("address_name").asText());
				place.put("category", doc.path("category_name").asText());
				place.put("latitude", doc.path("y").asDouble());
				place.put("longitude", doc.path("x").asDouble());
				places.add(place);
			}

			return places;
		}
	}

	public List<Map<String, Object>> searchNearbyPlaces(double latitude, double longitude, int radiusKm)
			throws IOException {
		return searchPlaces("음식점", latitude, longitude, radiusKm * 1000);
	}

	/**
	 * 좌표 반경 50m 이내에서 가장 가까운 장소명 검색 음식점 카테고리로 검색 후 가장 가까운 결과 반환, 없으면 null
	 */
	public String findNearestPlaceName(double latitude, double longitude) {
		String url = String.format("%s?query=음식점&x=%f&y=%f&radius=50&sort=distance&size=1", SEARCH_URL, longitude,
				latitude);

		Request request = new Request.Builder().url(url).addHeader("Authorization", "KakaoAK " + apiKey).get().build();

		try (Response response = client.newCall(request).execute()) {
			if (!response.isSuccessful() || response.body() == null) {
				return null;
			}

			JsonNode root = objectMapper.readTree(response.body().string());
			JsonNode documents = root.path("documents");

			if (documents.isArray() && documents.size() > 0) {
				return documents.get(0).path("place_name").asText(null);
			}
			return null;
		} catch (IOException e) {
			System.err.println("Kakao 장소 검색 실패: " + e.getMessage());
			return null;
		}
	}
}
