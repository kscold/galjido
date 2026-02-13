import type { PhotoAnalysisResult } from '@/types/guest';

const STORAGE_KEY = 'galjido_guest_analysis';

export const guestStorage = {
	save(results: PhotoAnalysisResult[]) {
		if (typeof window !== 'undefined') {
			sessionStorage.setItem(STORAGE_KEY, JSON.stringify(results));
		}
	},

	load(): PhotoAnalysisResult[] | null {
		if (typeof window !== 'undefined') {
			const data = sessionStorage.getItem(STORAGE_KEY);
			if (data) {
				return JSON.parse(data);
			}
		}
		return null;
	},

	clear() {
		if (typeof window !== 'undefined') {
			sessionStorage.removeItem(STORAGE_KEY);
		}
	},

	hasResults(): boolean {
		if (typeof window !== 'undefined') {
			return sessionStorage.getItem(STORAGE_KEY) !== null;
		}
		return false;
	},
};
