export interface User {
	id: number;
	email: string;
	name: string;
	createdAt: string;
}

export interface UserProfile {
	user: User;
	tasteProfile?: TasteProfile;
	visitCount: number;
}

export interface TasteProfile {
	id: number;
	userId: number;
	foodPreferences: Record<string, number>; // {"일식": 0.35, "양식": 0.28}
	atmospherePreferences: Record<string, number>;
	priceRange: {
		min: number;
		max: number;
	};
	activeAreas: Record<string, number>; // {"강남": 0.45, "홍대": 0.25}
	updatedAt: string;
}
