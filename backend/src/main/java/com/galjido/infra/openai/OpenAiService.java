package com.galjido.infra.openai;

import java.io.IOException;
import java.util.List;
import java.util.Map;
import java.util.concurrent.TimeUnit;

import org.springframework.beans.factory.annotation.Value;
import org.springframework.stereotype.Service;

import com.fasterxml.jackson.databind.JsonNode;
import com.fasterxml.jackson.databind.ObjectMapper;

import okhttp3.*;

@Service
public class OpenAiService {

	private static final String CHAT_API_URL = "https://api.openai.com/v1/chat/completions";
	private static final String IMAGE_API_URL = "https://api.openai.com/v1/images/generations";
	private static final MediaType JSON = MediaType.get("application/json");

	private final OkHttpClient client;
	private final ObjectMapper objectMapper;
	private final String apiKey;
	private final String model;

	public OpenAiService(@Value("${openai.api-key}") String apiKey, @Value("${openai.model:gpt-4o}") String model) {
		this.apiKey = apiKey;
		this.model = model;
		this.objectMapper = new ObjectMapper();
		this.client = new OkHttpClient.Builder().connectTimeout(30, TimeUnit.SECONDS).readTimeout(60, TimeUnit.SECONDS)
				.build();
	}

	/**
	 * GPT-4o Vision: 사진 분석 (음식 종류, 분위기, 가격대 추정)
	 */
	public Map<String, Object> analyzePhoto(String imageUrl) throws IOException {
		String prompt = """
				이 사진을 분석해서 다음 JSON 형식으로 답해줘. 반드시 JSON만 응답해:
				{
				    "foodType": "음식 종류 (한식/일식/중식/양식/카페/디저트/기타)",
				    "foodName": "구체적 음식명",
				    "atmosphere": "분위기 (조용한/활기찬/로맨틱/캐주얼/고급/가정적)",
				    "priceRange": "예상 가격대 (저가/중가/고가)",
				    "estimatedPrice": 예상 1인당 가격(숫자),
				    "satisfactionScore": 예상 만족도(0.0~1.0),
				    "tags": ["태그1", "태그2"],
				    "description": "한줄 설명"
				}
				""";

		Map<String, Object> requestBody = Map.of("model", "gpt-4o", "messages",
				List.of(Map.of("role", "user", "content",
						List.of(Map.of("type", "text", "text", prompt),
								Map.of("type", "image_url", "image_url", Map.of("url", imageUrl))))),
				"max_tokens", 500, "response_format", Map.of("type", "json_object"));

		String responseText = callApi(requestBody);
		return objectMapper.readValue(responseText, Map.class);
	}

	/**
	 * GPT-4o: 맥락 기반 맞춤 추천 생성
	 */
	public String generateRecommendation(String userTasteProfile, List<String> visitedPlaces,
			List<Map<String, Object>> candidatePlaces, String companion, String mood, Integer budget, String weather,
			String timeOfDay) throws IOException {
		String prompt = String.format("""
				너는 맛집 추천 AI "갈지도"야. 사용자의 취향과 맥락을 고려해서 최적의 장소를 추천해줘.

				## 사용자 취향 프로필
				%s

				## 이미 방문한 장소 (제외해야 함)
				%s

				## 후보 장소 목록
				%s

				## 현재 맥락
				- 누구랑: %s
				- 분위기: %s
				- 예산: %s원
				- 날씨: %s
				- 시간대: %s

				위 후보 중에서 방문하지 않은 곳 3~5개를 추천해줘.
				반드시 아래 JSON 형식으로 응답해:
				{
				    "recommendations": [
				        {
				            "placeName": "장소명",
				            "reason": "추천 이유 (사용자 취향 기반 설명)",
				            "matchScore": 0.95
				        }
				    ],
				    "aiComment": "전체 추천에 대한 한마디",
				    "courseRoute": "추천 동선 설명"
				}
				""", userTasteProfile, String.join(", ", visitedPlaces),
				objectMapper.writeValueAsString(candidatePlaces), companion != null ? companion : "정보없음",
				mood != null ? mood : "아무거나", budget != null ? budget : "무관", weather != null ? weather : "맑음",
				timeOfDay != null ? timeOfDay : "점심");

		Map<String, Object> requestBody = Map.of("model", model, "messages",
				List.of(Map.of("role", "system", "content", "너는 한국 맛집/카페 추천 전문 AI '갈지도'야. 항상 JSON으로 응답해."),
						Map.of("role", "user", "content", prompt)),
				"max_tokens", 1500, "response_format", Map.of("type", "json_object"));

		return callApi(requestBody);
	}

	/**
	 * GPT-4o: 취향 프로필 분석/갱신
	 */
	public String analyzeTasteProfile(List<Map<String, Object>> visitHistory) throws IOException {
		String prompt = String.format("""
				아래 방문 기록을 분석해서 사용자의 취향 프로필을 JSON으로 만들어줘:

				방문 기록:
				%s

				응답 형식:
				{
				    "foodPreferences": {"한식": 0.35, "일식": 0.28, ...},
				    "atmospherePreferences": {"조용한": 0.6, "활기찬": 0.3, ...},
				    "priceRange": {"min": 15000, "max": 30000},
				    "activeAreas": {"강남": 0.45, "홍대": 0.25, ...}
				}
				비율의 합은 각각 1.0이어야 해. 방문 빈도를 기반으로 계산해줘.
				""", objectMapper.writeValueAsString(visitHistory));

		Map<String, Object> requestBody = Map.of("model", model, "messages",
				List.of(Map.of("role", "user", "content", prompt)), "max_tokens", 800, "response_format",
				Map.of("type", "json_object"));

		return callApi(requestBody);
	}

	/**
	 * DALL-E: 공유 카드 이미지 생성
	 */
	public String generateShareCardImage(String userName, int visitCount, List<String> topPlaces) throws IOException {
		String prompt = String.format("""
				"갈지도" 앱의 공유 카드 이미지를 만들어줘. 다음 정보를 포함해:
				- 사용자명: %s
				- 방문 횟수: %d곳
				- 상위 5개 장소: %s

				한국 맛집 앱 느낌으로, 모던하고 깔끔한 디자인으로 만들어줘.
				배경은 그라데이션, 텍스트는 가독성 좋게, 아이콘과 일러스트 포함.
				""", userName, visitCount, String.join(", ", topPlaces));

		Map<String, Object> requestBody = Map.of(
			"model", "dall-e-3",
			"prompt", prompt,
			"n", 1,
			"size", "1024x1024",
			"quality", "standard"
		);

		String json = objectMapper.writeValueAsString(requestBody);

		Request request = new Request.Builder()
			.url(IMAGE_API_URL)
			.addHeader("Authorization", "Bearer " + apiKey)
			.addHeader("Content-Type", "application/json")
			.post(RequestBody.create(json, JSON))
			.build();

		try (Response response = client.newCall(request).execute()) {
			if (!response.isSuccessful()) {
				throw new IOException("DALL-E API 호출 실패: " + response.code() + " " + response.body().string());
			}

			String body = response.body().string();
			JsonNode root = objectMapper.readTree(body);
			return root.path("data").get(0).path("url").asText();
		}
	}

	private String callApi(Map<String, Object> requestBody) throws IOException {
		String json = objectMapper.writeValueAsString(requestBody);

		Request request = new Request.Builder().url(CHAT_API_URL).addHeader("Authorization", "Bearer " + apiKey)
				.addHeader("Content-Type", "application/json").post(RequestBody.create(json, JSON)).build();

		try (Response response = client.newCall(request).execute()) {
			if (!response.isSuccessful()) {
				throw new IOException("OpenAI API 호출 실패: " + response.code() + " " + response.body().string());
			}

			String body = response.body().string();
			JsonNode root = objectMapper.readTree(body);
			return root.path("choices").get(0).path("message").path("content").asText();
		}
	}
}
