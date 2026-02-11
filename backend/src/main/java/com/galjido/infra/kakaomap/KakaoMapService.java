package com.galjido.infra.kakaomap;

import java.io.IOException;
import java.net.URLEncoder;
import java.nio.charset.StandardCharsets;
import java.util.ArrayList;
import java.util.LinkedHashMap;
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

	private static final String KEYWORD_SEARCH_URL = "https://dapi.kakao.com/v2/local/search/keyword.json";
	private static final String COORD_TO_ADDRESS_URL = "https://dapi.kakao.com/v2/local/geo/coord2address.json";
	private static final String COORD_TO_REGION_URL = "https://dapi.kakao.com/v2/local/geo/coord2regioncode.json";
	private static final String CATEGORY_SEARCH_URL = "https://dapi.kakao.com/v2/local/search/category.json";

	private final OkHttpClient client;
	private final ObjectMapper objectMapper;
	private final String restApiKey;

	public KakaoMapService(@Value("${kakao.rest-api-key}") String restApiKey) {
		this.restApiKey = restApiKey;
		this.objectMapper = new ObjectMapper();
		this.client = new OkHttpClient.Builder().connectTimeout(10, TimeUnit.SECONDS).readTimeout(10, TimeUnit.SECONDS)
				.build();
	}

	/**
	 * Reverse Geocoding: 좌표 → 주소 변환
	 */
	public Map<String, String> coordToAddress(double latitude, double longitude) throws IOException {
		String url = COORD_TO_ADDRESS_URL + "?x=" + longitude + "&y=" + latitude;
		JsonNode root = callApi(url);
		JsonNode documents = root.path("documents");

		Map<String, String> result = new LinkedHashMap<>();
		if (documents.isArray() && !documents.isEmpty()) {
			JsonNode doc = documents.get(0);
			JsonNode roadAddress = doc.path("road_address");
			JsonNode address = doc.path("address");

			if (!roadAddress.isNull() && roadAddress.has("address_name")) {
				result.put("roadAddress", roadAddress.path("address_name").asText());
			}
			if (!address.isNull() && address.has("address_name")) {
				result.put("address", address.path("address_name").asText());
			}
		}
		return result;
	}

	/**
	 * 키워드로 장소 검색
	 */
	public List<Map<String, Object>> searchByKeyword(String keyword, double latitude, double longitude, int radius)
			throws IOException {
		String encodedKeyword = URLEncoder.encode(keyword, StandardCharsets.UTF_8);
		String url = KEYWORD_SEARCH_URL + "?query=" + encodedKeyword + "&x=" + longitude + "&y=" + latitude + "&radius="
				+ radius + "&sort=accuracy";

		return parseSearchResults(callApi(url));
	}

	/**
	 * 카테고리로 주변 장소 검색 (음식점: FD6, 카페: CE7)
	 */
	public List<Map<String, Object>> searchByCategory(String categoryCode, double latitude, double longitude,
			int radius) throws IOException {
		String url = CATEGORY_SEARCH_URL + "?category_group_code=" + categoryCode + "&x=" + longitude + "&y=" + latitude
				+ "&radius=" + radius + "&sort=accuracy";

		return parseSearchResults(callApi(url));
	}

	/**
	 * 좌표 → 지역 코드 (동 단위)
	 */
	public String coordToRegion(double latitude, double longitude) throws IOException {
		String url = COORD_TO_REGION_URL + "?x=" + longitude + "&y=" + latitude;
		JsonNode root = callApi(url);
		JsonNode documents = root.path("documents");

		if (documents.isArray() && !documents.isEmpty()) {
			for (JsonNode doc : documents) {
				if ("H".equals(doc.path("region_type").asText())) {
					return doc.path("address_name").asText();
				}
			}
		}
		return "";
	}

	private List<Map<String, Object>> parseSearchResults(JsonNode root) {
		List<Map<String, Object>> places = new ArrayList<>();
		JsonNode documents = root.path("documents");

		if (documents.isArray()) {
			for (JsonNode doc : documents) {
				Map<String, Object> place = new LinkedHashMap<>();
				place.put("placeName", doc.path("place_name").asText());
				place.put("address", doc.path("address_name").asText());
				place.put("roadAddress", doc.path("road_address_name").asText());
				place.put("phone", doc.path("phone").asText());
				place.put("category", doc.path("category_name").asText());
				place.put("latitude", Double.parseDouble(doc.path("y").asText()));
				place.put("longitude", Double.parseDouble(doc.path("x").asText()));
				place.put("placeUrl", doc.path("place_url").asText());
				place.put("distance", doc.path("distance").asText());
				places.add(place);
			}
		}
		return places;
	}

	private JsonNode callApi(String url) throws IOException {
		Request request = new Request.Builder().url(url).addHeader("Authorization", "KakaoAK " + restApiKey).get()
				.build();

		try (Response response = client.newCall(request).execute()) {
			if (!response.isSuccessful()) {
				throw new IOException("카카오맵 API 호출 실패: " + response.code());
			}
			return objectMapper.readTree(response.body().string());
		}
	}
}
