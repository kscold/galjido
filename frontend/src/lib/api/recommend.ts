import type {
	ApiResponse,
	GroupRecommendRequest,
	RecommendRequest,
	RecommendResponse,
} from '@/types';
import { apiClient } from './client';

export const recommendApi = {
	/**
	 * AI 맞춤 추천 요청
	 */
	async getRecommendations(request: RecommendRequest): Promise<ApiResponse<RecommendResponse>> {
		return apiClient.post<RecommendResponse>('/recommend', request);
	},

	/**
	 * 게스트 추천 (로그인 불필요)
	 */
	async getGuestRecommendations(
		request: RecommendRequest
	): Promise<ApiResponse<RecommendResponse>> {
		return apiClient.post<RecommendResponse>('/recommend/guest', request);
	},

	/**
	 * 그룹 추천 요청
	 */
	async getGroupRecommendations(
		request: GroupRecommendRequest
	): Promise<ApiResponse<RecommendResponse>> {
		return apiClient.post<RecommendResponse>('/recommend/group', request);
	},
};
