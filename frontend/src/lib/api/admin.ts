import type { ApiResponse } from '@/types';
import { apiClient } from './client';

export interface AdminLoginRequest {
	username: string;
	password: string;
}

export interface AdminLoginResponse {
	token: string;
	username: string;
}

export interface User {
	id: number;
	email: string;
	name: string;
	role: string;
	provider: string;
	createdAt: string;
}

export interface AdminStats {
	totalUsers: number;
	totalVisits: number;
	recentUsers: User[];
	recentVisits: any[];
}

export const adminApi = {
	/**
	 * 어드민 로그인
	 */
	async login(credentials: AdminLoginRequest): Promise<ApiResponse<AdminLoginResponse>> {
		return apiClient.post<AdminLoginResponse>('/admin/login', credentials);
	},

	/**
	 * 전체 통계
	 */
	async getStats(): Promise<ApiResponse<AdminStats>> {
		return apiClient.get<AdminStats>('/admin/stats');
	},

	/**
	 * 사용자 목록
	 */
	async getUsers(page: number = 0, size: number = 20): Promise<ApiResponse<any>> {
		return apiClient.get<any>(`/admin/users?page=${page}&size=${size}`);
	},

	/**
	 * 사용자 삭제
	 */
	async deleteUser(userId: number): Promise<ApiResponse<void>> {
		return apiClient.delete(`/admin/users/${userId}`);
	},

	/**
	 * 방문 기록 목록
	 */
	async getVisits(page: number = 0, size: number = 20): Promise<ApiResponse<any>> {
		return apiClient.get<any>(`/admin/visits?page=${page}&size=${size}`);
	},

	/**
	 * 방문 기록 삭제
	 */
	async deleteVisit(visitId: number): Promise<ApiResponse<void>> {
		return apiClient.delete(`/admin/visits/${visitId}`);
	},
};
