import type { ApiResponse } from '@/types';
import type { GuestAnalyzeResponse, GuestSaveResponse, PhotoAnalysisResult } from '@/types/guest';
import { apiClient } from './client';

export const guestApi = {
	/**
	 * 게스트 사진 분석 (로그인 불필요)
	 */
	async analyzePhotos(
		photos: Array<{
			photoUrl: string;
			latitude?: number;
			longitude?: number;
			visitedDate?: string;
		}>
	): Promise<ApiResponse<GuestAnalyzeResponse>> {
		return apiClient.post<GuestAnalyzeResponse>('/guest/analyze', { photos });
	},

	/**
	 * 분석 결과 저장 (로그인 필요)
	 */
	async saveResults(
		results: PhotoAnalysisResult[]
	): Promise<ApiResponse<GuestSaveResponse>> {
		return apiClient.post<GuestSaveResponse>('/guest/save', { results });
	},
};
