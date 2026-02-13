import { apiClient } from './client';
import type { ApiResponse, Visit } from '@/types';

export const shareApi = {
	/**
	 * 다른 사용자의 맛집 지도 조회
	 */
	getSharedVisits: async (userId: number): Promise<ApiResponse<Visit[]>> => {
		return apiClient.get(`/share/${userId}`);
	},

	/**
	 * 공유 카드 이미지 생성 (DALL-E)
	 */
	generateShareCard: async (userId: number = 1): Promise<ApiResponse<string>> => {
		return apiClient.post(`/share/card?userId=${userId}`);
	},
};
