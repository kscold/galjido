import axios, { AxiosError, AxiosInstance, AxiosRequestConfig } from 'axios';
import type { ApiError, ApiResponse } from '@/types';

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8080/api';

class ApiClient {
	private client: AxiosInstance;

	constructor() {
		this.client = axios.create({
			baseURL: API_BASE_URL,
			timeout: 30000,
			headers: {
				'Content-Type': 'application/json',
			},
		});

		this.setupInterceptors();
	}

	private setupInterceptors() {
		// Request interceptor
		this.client.interceptors.request.use(
			(config) => {
				// Add auth token if available
				if (typeof window !== 'undefined') {
					const token = localStorage.getItem('token');
					if (token) {
						config.headers.Authorization = `Bearer ${token}`;
					}
				}
				return config;
			},
			(error) => Promise.reject(error)
		);

		// Response interceptor
		this.client.interceptors.response.use(
			(response) => response.data,
			(error: AxiosError<ApiError>) => {
				const apiError: ApiError = {
					status: error.response?.status || 500,
					message: error.response?.data?.message || '서버 오류가 발생했습니다.',
					detail: error.response?.data?.detail,
					timestamp: error.response?.data?.timestamp,
				};

				// Handle specific status codes
				if (apiError.status === 401) {
					if (typeof window !== 'undefined') {
						localStorage.removeItem('token');
						window.location.href = '/';
					}
				} else if (apiError.status === 403) {
					console.error('Forbidden');
				} else if (apiError.status === 404) {
					console.error('Resource not found');
				}

				return Promise.reject(apiError);
			}
		);
	}

	async get<T = any>(url: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
		return this.client.get(url, config);
	}

	async post<T = any>(
		url: string,
		data?: any,
		config?: AxiosRequestConfig
	): Promise<ApiResponse<T>> {
		return this.client.post(url, data, config);
	}

	async put<T = any>(
		url: string,
		data?: any,
		config?: AxiosRequestConfig
	): Promise<ApiResponse<T>> {
		return this.client.put(url, data, config);
	}

	async patch<T = any>(
		url: string,
		data?: any,
		config?: AxiosRequestConfig
	): Promise<ApiResponse<T>> {
		return this.client.patch(url, data, config);
	}

	async delete<T = any>(url: string, config?: AxiosRequestConfig): Promise<ApiResponse<T>> {
		return this.client.delete(url, config);
	}

	async uploadFile<T = any>(
		url: string,
		formData: FormData,
		onUploadProgress?: (progressEvent: any) => void
	): Promise<ApiResponse<T>> {
		return this.client.post(url, formData, {
			headers: {
				'Content-Type': 'multipart/form-data',
			},
			onUploadProgress,
		});
	}
}

export const apiClient = new ApiClient();
