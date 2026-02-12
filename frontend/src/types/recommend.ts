export interface RecommendRequest {
	latitude: number;
	longitude: number;
	companion: 'alone' | 'couple' | 'friends'; // 혼자, 커플, 친구
	mood?: string; // 조용한, 활기찬, 분위기 있는
	budgetMin?: number;
	budgetMax?: number;
}

export interface PlaceRecommendation {
	placeName: string;
	address: string;
	latitude: number;
	longitude: number;
	category: string;
	reason: string; // AI가 추천하는 이유
	estimatedPrice?: number;
	distance?: number; // 현재 위치로부터 거리 (km)
}

export interface RecommendResponse {
	recommendations: PlaceRecommendation[];
	courseDescription?: string; // AI가 생성한 코스 설명
	weather?: string;
	timeOfDay?: string;
}

export interface GroupRecommendRequest {
	userIds: number[];
	latitude: number;
	longitude: number;
	budgetMin?: number;
	budgetMax?: number;
}
