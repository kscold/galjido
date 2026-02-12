import type { ApiResponse, TasteProfile, UserProfile } from '@/types';
import { apiClient } from './client';

export const profileApi = {
	/**
	 * 내 취향 프로필 조회
	 */
	async getMyTasteProfile(): Promise<ApiResponse<TasteProfile>> {
		return apiClient.get<TasteProfile>('/profile/taste');
	},

	/**
	 * 사용자 프로필 조회
	 */
	async getUserProfile(): Promise<ApiResponse<UserProfile>> {
		return apiClient.get<UserProfile>('/profile');
	},
};
