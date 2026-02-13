import { useCallback, useState } from 'react';
import { recommendApi } from '@/lib/api';
import type { ApiError, GroupRecommendRequest, RecommendRequest, RecommendResponse } from '@/types';

export function useRecommend() {
	const [recommendations, setRecommendations] = useState<RecommendResponse | null>(null);
	const [loading, setLoading] = useState(false);
	const [error, setError] = useState<ApiError | null>(null);

	const getRecommendations = useCallback(async (request: RecommendRequest) => {
		setLoading(true);
		setError(null);
		try {
			const response = await recommendApi.getRecommendations(request);
			setRecommendations(response.data);
		} catch (err) {
			setError(err as ApiError);
		} finally {
			setLoading(false);
		}
	}, []);

	const getGuestRecommendations = useCallback(async (request: RecommendRequest) => {
		setLoading(true);
		setError(null);
		try {
			const response = await recommendApi.getGuestRecommendations(request);
			setRecommendations(response.data);
		} catch (err) {
			setError(err as ApiError);
		} finally {
			setLoading(false);
		}
	}, []);

	const getGroupRecommendations = useCallback(async (request: GroupRecommendRequest) => {
		setLoading(true);
		setError(null);
		try {
			const response = await recommendApi.getGroupRecommendations(request);
			setRecommendations(response.data);
		} catch (err) {
			setError(err as ApiError);
		} finally {
			setLoading(false);
		}
	}, []);

	return {
		recommendations,
		loading,
		error,
		getRecommendations,
		getGuestRecommendations,
		getGroupRecommendations,
	};
}
