'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { Brain, Coffee, DollarSign, MapPin, RefreshCw, Sparkles } from 'lucide-react';
import { tasteApi } from '@/lib/api';
import { toast } from '@/lib/toast';
import type { TasteProfile } from '@/types';

export default function ProfilePage() {
	const router = useRouter();
	const [profile, setProfile] = useState<TasteProfile | null>(null);
	const [loading, setLoading] = useState(true);
	const [updating, setUpdating] = useState(false);

	useEffect(() => {
		fetchProfile();
	}, []);

	const fetchProfile = async () => {
		try {
			const response = await tasteApi.getMyProfile();
			setProfile(response.data);
		} catch (error) {
			console.error('프로필 조회 실패:', error);
		} finally {
			setLoading(false);
		}
	};

	const handleUpdate = async () => {
		setUpdating(true);
		try {
			const response = await tasteApi.updateProfile();
			setProfile(response.data);
			toast.success('취향 프로필이 갱신되었습니다!', {
				description: 'AI가 방문 기록을 분석했어요',
			});
		} catch (error) {
			console.error('프로필 갱신 실패:', error);
			toast.error('프로필 갱신에 실패했습니다', {
				description: '다시 시도해주세요',
			});
		} finally {
			setUpdating(false);
		}
	};

	if (loading) {
		return (
			<div className="flex min-h-screen items-center justify-center">
				<div className="h-8 w-8 animate-spin rounded-full border-2 border-gray-200 border-t-primary-500" />
			</div>
		);
	}

	if (!profile) {
		return (
			<div className="flex min-h-screen items-center justify-center p-6">
				<div className="text-center">
					<Brain className="mx-auto h-16 w-16 text-gray-300" />
					<h2 className="mt-4 text-xl font-bold text-gray-900">
						취향 프로필이 아직 생성되지 않았어요
					</h2>
					<p className="mt-2 text-gray-500">사진을 업로드하면 AI가 취향을 분석해요</p>
					<button
						onClick={() => router.push('/upload')}
						className="mt-6 rounded-xl bg-primary-500 px-6 py-3 font-semibold text-white transition-all hover:bg-primary-600"
					>
						사진 업로드하기
					</button>
				</div>
			</div>
		);
	}

	// 백분율 변환
	const toPercent = (value: number) => Math.round(value * 100);

	// 상위 항목만 표시
	const topFoods = Object.entries(profile.foodPreferences || {})
		.sort(([, a], [, b]) => b - a)
		.slice(0, 5);
	const topAtmospheres = Object.entries(profile.atmospherePreferences || {})
		.sort(([, a], [, b]) => b - a)
		.slice(0, 5);
	const topAreas = Object.entries(profile.activeAreas || {})
		.sort(([, a], [, b]) => b - a)
		.slice(0, 5);

	return (
		<div className="min-h-screen bg-gray-50 pb-20">
			{/* Header */}
			<div className="border-b border-gray-200 bg-white">
				<div className="mx-auto max-w-4xl px-6 py-6">
					<div className="flex items-center justify-between">
						<div>
							<h1 className="text-2xl font-extrabold text-gray-900">내 취향 프로필</h1>
							<p className="mt-1 text-sm text-gray-500">
								AI가 방문 기록을 분석해서 만든 나만의 취향
							</p>
						</div>
						<button
							onClick={handleUpdate}
							disabled={updating}
							className="inline-flex items-center gap-2 rounded-xl bg-gray-900 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-gray-800 disabled:opacity-50"
						>
							<RefreshCw className={`h-4 w-4 ${updating ? 'animate-spin' : ''}`} />
							{updating ? '갱신 중...' : '다시 분석하기'}
						</button>
					</div>
				</div>
			</div>

			<div className="mx-auto max-w-4xl px-6 py-8">
				<div className="space-y-6">
					{/* 음식 선호도 */}
					<div className="rounded-2xl border border-gray-200 bg-white p-6">
						<div className="mb-4 flex items-center gap-2">
							<div className="rounded-full bg-primary-50 p-2">
								<Coffee className="h-5 w-5 text-primary-600" />
							</div>
							<h2 className="text-lg font-bold text-gray-900">음식 선호도</h2>
						</div>
						<div className="space-y-3">
							{topFoods.map(([food, value]) => (
								<div key={food}>
									<div className="mb-1 flex items-center justify-between text-sm">
										<span className="font-medium text-gray-700">{food}</span>
										<span className="text-primary-600">{toPercent(value)}%</span>
									</div>
									<div className="h-2 overflow-hidden rounded-full bg-gray-100">
										<div
											className="h-full bg-gradient-to-r from-primary-400 to-primary-600 transition-all"
											style={{ width: `${toPercent(value)}%` }}
										/>
									</div>
								</div>
							))}
						</div>
					</div>

					{/* 분위기 선호도 */}
					<div className="rounded-2xl border border-gray-200 bg-white p-6">
						<div className="mb-4 flex items-center gap-2">
							<div className="rounded-full bg-secondary-50 p-2">
								<Sparkles className="h-5 w-5 text-secondary-600" />
							</div>
							<h2 className="text-lg font-bold text-gray-900">분위기 선호도</h2>
						</div>
						<div className="space-y-3">
							{topAtmospheres.map(([atmosphere, value]) => (
								<div key={atmosphere}>
									<div className="mb-1 flex items-center justify-between text-sm">
										<span className="font-medium text-gray-700">{atmosphere}</span>
										<span className="text-secondary-600">{toPercent(value)}%</span>
									</div>
									<div className="h-2 overflow-hidden rounded-full bg-gray-100">
										<div
											className="h-full bg-gradient-to-r from-secondary-400 to-secondary-600 transition-all"
											style={{ width: `${toPercent(value)}%` }}
										/>
									</div>
								</div>
							))}
						</div>
					</div>

					{/* 가격대 */}
					<div className="rounded-2xl border border-gray-200 bg-white p-6">
						<div className="mb-4 flex items-center gap-2">
							<div className="rounded-full bg-accent-50 p-2">
								<DollarSign className="h-5 w-5 text-accent-600" />
							</div>
							<h2 className="text-lg font-bold text-gray-900">선호 가격대</h2>
						</div>
						<div className="rounded-xl bg-gradient-to-br from-accent-50 to-orange-50 p-6">
							<p className="text-center text-3xl font-bold text-gray-900">
								{profile.priceRange?.min?.toLocaleString()}원 ~{' '}
								{profile.priceRange?.max?.toLocaleString()}원
							</p>
							<p className="mt-2 text-center text-sm text-gray-500">1인 기준</p>
						</div>
					</div>

					{/* 활동 지역 */}
					<div className="rounded-2xl border border-gray-200 bg-white p-6">
						<div className="mb-4 flex items-center gap-2">
							<div className="rounded-full bg-green-50 p-2">
								<MapPin className="h-5 w-5 text-green-600" />
							</div>
							<h2 className="text-lg font-bold text-gray-900">주요 활동 지역</h2>
						</div>
						<div className="space-y-3">
							{topAreas.map(([area, value]) => (
								<div key={area}>
									<div className="mb-1 flex items-center justify-between text-sm">
										<span className="font-medium text-gray-700">{area}</span>
										<span className="text-green-600">{toPercent(value)}%</span>
									</div>
									<div className="h-2 overflow-hidden rounded-full bg-gray-100">
										<div
											className="h-full bg-gradient-to-r from-green-400 to-green-600 transition-all"
											style={{ width: `${toPercent(value)}%` }}
										/>
									</div>
								</div>
							))}
						</div>
					</div>

					{/* 마지막 갱신 시간 */}
					<p className="text-center text-xs text-gray-400">
						마지막 갱신: {new Date(profile.updatedAt).toLocaleString('ko-KR')}
					</p>
				</div>
			</div>
		</div>
	);
}
