export interface Visit {
	id: number;
	userId: number;
	placeName: string;
	address: string;
	latitude: number;
	longitude: number;
	visitedAt: string;
	photoUrl?: string;
	foodType?: string;
	atmosphere?: string;
	priceRange?: string;
	satisfactionScore?: number;
	aiAnalysis?: Record<string, any>;
	createdAt: string;
}

export interface VisitStats {
	totalVisits: number;
	categoryBreakdown: Record<string, number>;
	areaBreakdown: Record<string, number>;
	avgSatisfaction: number;
	recentVisits: Visit[];
}

export interface VisitUploadRequest {
	photos: File[];
}

export interface VisitUploadResponse {
	visits: Visit[];
	failed: Array<{
		fileName: string;
		reason: string;
	}>;
}
