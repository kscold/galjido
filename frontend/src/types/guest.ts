export interface PhotoAnalysisResult {
	photoUrl: string;
	address: string;
	latitude: number | null;
	longitude: number | null;
	visitedDate: string | null;
	foodType: string;
	foodName: string | null;
	atmosphere: string;
	priceRange: string;
	estimatedPrice: number | null;
	satisfactionScore: number | null;
	tags: string[];
	description: string;
	aiAnalysis: Record<string, any>;
}

export interface GuestAnalyzeResponse {
	results: PhotoAnalysisResult[];
	failed: Array<{
		photoUrl: string;
		reason: string;
	}>;
}

export interface GuestSaveResponse {
	savedCount: number;
	message: string;
}
