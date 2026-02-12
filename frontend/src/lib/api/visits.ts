import type {
	ApiResponse,
	Visit,
	VisitStats,
	VisitUploadRequest,
	VisitUploadResponse,
} from '@/types';
import { apiClient } from './client';

export const visitsApi = {
	/**
	 * 사진 업로드 → 방문 기록 생성
	 */
	async uploadPhotos(photos: File[]): Promise<ApiResponse<VisitUploadResponse>> {
		const formData = new FormData();
		photos.forEach((photo) => {
			formData.append('photos', photo);
		});

		return apiClient.uploadFile<VisitUploadResponse>('/visits/upload', formData);
	},

	/**
	 * 내 방문 기록 조회
	 */
	async getMyVisits(): Promise<ApiResponse<Visit[]>> {
		return apiClient.get<Visit[]>('/visits');
	},

	/**
	 * 지도용 방문 기록 (좌표)
	 */
	async getVisitsForMap(): Promise<ApiResponse<Visit[]>> {
		return apiClient.get<Visit[]>('/visits/map');
	},

	/**
	 * 방문 통계
	 */
	async getStats(): Promise<ApiResponse<VisitStats>> {
		return apiClient.get<VisitStats>('/visits/stats');
	},

	/**
	 * 특정 방문 기록 상세
	 */
	async getVisitById(id: number): Promise<ApiResponse<Visit>> {
		return apiClient.get<Visit>(`/visits/${id}`);
	},

	/**
	 * 방문 기록 삭제
	 */
	async deleteVisit(id: number): Promise<ApiResponse<void>> {
		return apiClient.delete(`/visits/${id}`);
	},
};
