export interface ApiResponse<T = any> {
	status: number;
	data: T;
	message?: string;
}

export interface ApiError {
	status: number;
	message: string;
	detail?: string;
	timestamp?: string;
}

export interface PaginatedResponse<T> {
	items: T[];
	total: number;
	page: number;
	pageSize: number;
	hasNext: boolean;
}
