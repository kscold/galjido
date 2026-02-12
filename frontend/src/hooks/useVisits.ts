import { useCallback, useState } from 'react';
import { visitsApi } from '@/lib/api';
import type { ApiError, Visit, VisitStats } from '@/types';

export function useVisits() {
	const [visits, setVisits] = useState<Visit[]>([]);
	const [stats, setStats] = useState<VisitStats | null>(null);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<ApiError | null>(null);

	const fetchVisits = useCallback(async () => {
		setLoading(true);
		setError(null);
		try {
			const response = await visitsApi.getMyVisits();
			setVisits(response.data);
		} catch (err) {
			setError(err as ApiError);
		} finally {
			setLoading(false);
		}
	}, []);

	const fetchStats = useCallback(async () => {
		setLoading(true);
		setError(null);
		try {
			const response = await visitsApi.getStats();
			setStats(response.data);
		} catch (err) {
			setError(err as ApiError);
		} finally {
			setLoading(false);
		}
	}, []);

	const deleteVisit = useCallback(async (id: number) => {
		setLoading(true);
		setError(null);
		try {
			await visitsApi.deleteVisit(id);
			setVisits((prev) => prev.filter((v) => v.id !== id));
		} catch (err) {
			setError(err as ApiError);
		} finally {
			setLoading(false);
		}
	}, []);

	return {
		visits,
		stats,
		loading,
		error,
		fetchVisits,
		fetchStats,
		deleteVisit,
	};
}
