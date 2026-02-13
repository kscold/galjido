import { apiClient } from './client';
import type { ApiResponse, TasteProfile } from '@/types';

export const tasteApi = {
	/**
	 * 내 취향 프로필 조회
	 */
	getMyProfile: async (userId: number = 1): Promise<ApiResponse<TasteProfile>> => {
		return apiClient.get(`/profile/taste?userId=${userId}`);
	},

	/**
	 * 취향 프로필 갱신 (수동)
	 */
	updateProfile: async (userId: number = 1): Promise<ApiResponse<TasteProfile>> => {
		return apiClient.post(`/profile/taste/update?userId=${userId}`);
	},
};
