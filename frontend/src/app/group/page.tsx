'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Loader2, Plus, Sparkles, Users, X } from 'lucide-react';
import { recommendApi } from '@/lib/api';
import { getCurrentUserId } from '@/lib/auth/jwt';
import { toast } from '@/lib/toast';
import type { RecommendResponse } from '@/types';
import RecommendResults from '@/features/recommend/components/RecommendResults';

export default function GroupRecommendPage() {
	const router = useRouter();
	const [userIds, setUserIds] = useState<number[]>([]);
	const [newUserId, setNewUserId] = useState('');
	const [budgetMax, setBudgetMax] = useState(30000);
	const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
	const [gettingLocation, setGettingLocation] = useState(false);
	const [loading, setLoading] = useState(false);
	const [result, setResult] = useState<RecommendResponse | null>(null);

	// 로그인한 사용자를 자동으로 추가
	useEffect(() => {
		const currentUserId = getCurrentUserId();
		if (currentUserId && !userIds.includes(currentUserId)) {
			setUserIds([currentUserId]);
		}
	}, []);

	const addUserId = () => {
		const id = parseInt(newUserId);
		if (id && !userIds.includes(id)) {
			setUserIds([...userIds, id]);
			setNewUserId('');
		}
	};

	const removeUserId = (id: number) => {
		setUserIds(userIds.filter((uid) => uid !== id));
	};

	const handleGetCurrentLocation = async () => {
		setGettingLocation(true);
		try {
			const position = await new Promise<GeolocationPosition>((resolve, reject) => {
				navigator.geolocation.getCurrentPosition(resolve, reject);
			});

			setLocation({
				lat: position.coords.latitude,
				lng: position.coords.longitude,
			});
		} catch (error) {
			console.error('위치 가져오기 실패:', error);
			toast.error('위치를 가져올 수 없습니다', {
				description: '위치 권한을 확인해주세요',
			});
		} finally {
			setGettingLocation(false);
		}
	};

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();

		if (userIds.length < 2) {
			toast.warning('최소 2명 이상의 사용자가 필요합니다', {
				description: '친구를 추가해주세요',
			});
			return;
		}

		let currentLocation = location;
		if (!currentLocation) {
			setGettingLocation(true);
			try {
				const position = await new Promise<GeolocationPosition>((resolve, reject) => {
					navigator.geolocation.getCurrentPosition(resolve, reject);
				});
				currentLocation = {
					lat: position.coords.latitude,
					lng: position.coords.longitude,
				};
				setLocation(currentLocation);
			} catch {
				toast.error('위치를 가져올 수 없습니다', {
					description: '위치 권한을 확인해주세요',
				});
				setGettingLocation(false);
				return;
			}
			setGettingLocation(false);
		}

		setLoading(true);
		try {
			const response = await recommendApi.getGroupRecommendations({
				userIds,
				latitude: currentLocation.lat,
				longitude: currentLocation.lng,
				budgetMax,
			});
			setResult(response.data);
		} catch (error) {
			console.error('그룹 추천 실패:', error);
			toast.error('추천에 실패했습니다', {
				description: '다시 시도해주세요',
			});
		} finally {
			setLoading(false);
		}
	};

	if (result) {
		return (
			<div className="min-h-screen bg-gray-50 pb-20">
				<div className="border-b border-gray-200 bg-white">
					<div className="mx-auto max-w-3xl px-6 py-6">
						<h1 className="text-2xl font-extrabold text-gray-900">그룹 추천 결과</h1>
						<p className="mt-1 text-sm text-gray-500">{userIds.length}명 모두가 안 가본 곳</p>
					</div>
				</div>
				<div className="mx-auto max-w-3xl px-6 py-8">
					<RecommendResults results={result} onReset={() => setResult(null)} />
				</div>
			</div>
		);
	}

	return (
		<div className="min-h-screen bg-gray-50 pb-20">
			<div className="border-b border-gray-200 bg-white">
				<div className="mx-auto max-w-3xl px-6 py-6">
					<h1 className="text-2xl font-extrabold text-gray-900">그룹 추천</h1>
					<p className="mt-1 text-sm text-gray-500">친구들과 함께 갈 곳을 추천받아보세요</p>
				</div>
			</div>

			<div className="mx-auto max-w-3xl px-6 py-8">
				<form onSubmit={handleSubmit} className="space-y-8">
					{/* 참여자 추가 */}
					<div className="rounded-2xl border border-gray-200 bg-white p-6">
						<div className="mb-4 flex items-center gap-2">
							<Users className="h-5 w-5 text-primary-500" />
							<h2 className="text-lg font-bold text-gray-900">참여자</h2>
						</div>

						<div className="mb-4 flex gap-2">
							<input
								type="number"
								value={newUserId}
								onChange={(e) => setNewUserId(e.target.value)}
								placeholder="사용자 ID 입력"
								className="flex-1 rounded-lg border border-gray-200 px-4 py-2 focus:border-primary-500 focus:outline-none focus:ring-2 focus:ring-primary-500/20"
							/>
							<button
								type="button"
								onClick={addUserId}
								className="inline-flex items-center gap-2 rounded-lg bg-primary-500 px-4 py-2 font-semibold text-white transition-all hover:bg-primary-600"
							>
								<Plus className="h-4 w-4" />
								추가
							</button>
						</div>

						<div className="flex flex-wrap gap-2">
							{userIds.map((id) => (
								<span
									key={id}
									className="inline-flex items-center gap-2 rounded-full bg-primary-50 px-3 py-1.5 text-sm font-medium text-primary-700"
								>
									사용자 {id}
									{userIds.length > 1 && (
										<button
											type="button"
											onClick={() => removeUserId(id)}
											className="rounded-full hover:bg-primary-100"
										>
											<X className="h-3 w-3" />
										</button>
									)}
								</span>
							))}
						</div>
					</div>

					{/* 위치 */}
					<div className="rounded-2xl border border-gray-200 bg-white p-6">
						<h2 className="mb-4 text-lg font-bold text-gray-900">위치</h2>
						<button
							type="button"
							onClick={handleGetCurrentLocation}
							disabled={gettingLocation}
							className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 font-medium text-gray-700 transition-all hover:bg-gray-100 disabled:opacity-50"
						>
							{gettingLocation ? (
								<span className="inline-flex items-center gap-2">
									<Loader2 className="h-4 w-4 animate-spin" />
									위치 가져오는 중...
								</span>
							) : location ? (
								'✓ 현재 위치 설정됨'
							) : (
								'현재 위치 사용'
							)}
						</button>
					</div>

					{/* 예산 */}
					<div className="rounded-2xl border border-gray-200 bg-white p-6">
						<h2 className="mb-4 text-lg font-bold text-gray-900">최대 예산 (1인 기준)</h2>
						<div className="flex items-center justify-between mb-3">
							<span className="text-sm text-gray-600">최대</span>
							<span className="font-semibold text-gray-900">{budgetMax.toLocaleString()}원</span>
						</div>
						<input
							type="range"
							min="5000"
							max="100000"
							step="5000"
							value={budgetMax}
							onChange={(e) => setBudgetMax(parseInt(e.target.value))}
							className="w-full"
						/>
					</div>

					{/* Submit */}
					<button
						type="submit"
						disabled={loading || userIds.length < 2}
						className="w-full rounded-xl bg-gradient-to-r from-primary-500 to-secondary-500 py-4 font-semibold text-white shadow-lg transition-all hover:shadow-xl disabled:opacity-50 disabled:cursor-not-allowed"
					>
						{loading ? (
							<span className="inline-flex items-center gap-2">
								<Loader2 className="h-5 w-5 animate-spin" />
								AI가 추천 중...
							</span>
						) : (
							<span className="inline-flex items-center justify-center gap-2">
								<Sparkles className="h-5 w-5" />
								그룹 추천 받기
							</span>
						)}
					</button>
				</form>
			</div>
		</div>
	);
}
