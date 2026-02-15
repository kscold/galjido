'use client';

import { useEffect, useMemo, useState } from 'react';
import dynamic from 'next/dynamic';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Download, Loader2, Share2, Sparkles, Upload } from 'lucide-react';
import MapFilters, { type FilterState } from '@/features/map/components/MapFilters';
import StatsPanel from '@/features/map/components/StatsPanel';
import { useVisits } from '@/hooks';
import { getCurrentUserId } from '@/lib/auth/jwt';
import { toast } from '@/lib/toast';
import type { Visit } from '@/types';

// 카카오맵을 SSR 제외하고 클라이언트에서만 로드
const VisitMap = dynamic(() => import('@/features/map/components/VisitMap'), {
	ssr: false,
	loading: () => (
		<div className="flex h-full items-center justify-center bg-gray-100">
			<Loader2 className="h-8 w-8 animate-spin text-primary-500" />
		</div>
	),
});

export default function MapPage() {
	const router = useRouter();
	const { visits, stats, loading, error, fetchVisits, fetchStats } = useVisits();
	const [filters, setFilters] = useState<FilterState>({
		foodTypes: [],
	});
	const [showStats, setShowStats] = useState(false);

	useEffect(() => {
		fetchVisits();
		fetchStats();
	}, [fetchVisits, fetchStats]);

	// 필터링된 방문 기록
	const filteredVisits = useMemo(() => {
		return visits.filter((visit) => {
			// 음식 종류 필터
			if (
				filters.foodTypes.length > 0 &&
				visit.foodType &&
				!filters.foodTypes.includes(visit.foodType)
			) {
				return false;
			}

			// 만족도 필터
			if (
				filters.minSatisfaction &&
				(!visit.satisfactionScore || visit.satisfactionScore < filters.minSatisfaction)
			) {
				return false;
			}

			return true;
		});
	}, [visits, filters]);

	if (loading && visits.length === 0) {
		return (
			<div className="flex h-screen items-center justify-center">
				<div className="text-center">
					<Loader2 className="mx-auto mb-4 h-12 w-12 animate-spin text-primary-500" />
					<p className="text-gray-600">지도를 불러오는 중...</p>
				</div>
			</div>
		);
	}

	if (error) {
		return (
			<div className="flex h-screen items-center justify-center">
				<div className="text-center">
					<p className="text-red-600">오류가 발생했습니다: {error.message}</p>
					<button
						onClick={() => fetchVisits()}
						className="mt-4 rounded-lg bg-primary-500 px-4 py-2 text-white"
					>
						다시 시도
					</button>
				</div>
			</div>
		);
	}

	if (visits.length === 0) {
		return (
			<div className="flex h-screen items-center justify-center bg-gradient-to-br from-gray-50 to-primary-50/20">
				<div className="max-w-md text-center">
					<div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-primary-100">
						<Upload className="h-10 w-10 text-primary-500" />
					</div>
					<h2 className="mb-3 text-2xl font-bold text-gray-900">아직 방문 기록이 없어요</h2>
					<p className="mb-6 text-gray-600">사진을 업로드하면 자동으로 지도에 표시됩니다</p>
					<button
						onClick={() => router.push('/upload')}
						className="inline-flex items-center gap-2 rounded-full bg-primary-500 px-6 py-3 font-semibold text-white shadow-lg transition-all hover:bg-primary-600"
					>
						<Upload className="h-5 w-5" />
						사진 업로드하기
					</button>
				</div>
			</div>
		);
	}

	return (
		<div className="flex h-screen flex-col">
			{/* Header */}
			<header className="border-b border-gray-200 bg-white">
				<div className="flex items-center justify-between px-6 py-4">
					<div className="flex items-center gap-4">
						<button
							onClick={() => router.back()}
							className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 transition-colors hover:text-gray-900"
						>
							<ArrowLeft className="h-4 w-4" />
							뒤로
						</button>
						<h1 className="text-xl font-bold text-gray-900">내 맛집 지도</h1>
					</div>

					<div className="flex items-center gap-3">
						<MapFilters onFilterChange={setFilters} />

						<button
							onClick={() => setShowStats(!showStats)}
							className={`
                inline-flex items-center gap-2 rounded-full border px-4 py-2 text-sm font-medium transition-all
                ${
									showStats
										? 'border-primary-500 bg-primary-50 text-primary-700'
										: 'border-gray-200 bg-white text-gray-700 hover:bg-gray-50'
								}
              `}
						>
							<Sparkles className="h-4 w-4" />
							통계
						</button>

						<button
							onClick={() => {
								const currentUserId = getCurrentUserId();
								if (!currentUserId) {
									toast.warning('로그인이 필요합니다', {
										description: '먼저 로그인해주세요',
									});
									return;
								}
								const shareUrl = `${window.location.origin}/share/${currentUserId}`;
								navigator.clipboard.writeText(shareUrl);
								toast.success('공유 링크가 복사되었습니다!', {
									description: '친구들과 공유해보세요',
								});
							}}
							className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-all hover:bg-gray-50"
						>
							<Share2 className="h-4 w-4" />
							공유
						</button>

						<button
							onClick={() => router.push('/recommend')}
							className="inline-flex items-center gap-2 rounded-full bg-primary-500 px-5 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-primary-600"
						>
							<Sparkles className="h-4 w-4" />
							AI 추천받기
						</button>
					</div>
				</div>
			</header>

			{/* Main Content */}
			<div className="relative flex flex-1 overflow-hidden">
				{/* Map */}
				<div className="flex-1">
					<VisitMap visits={filteredVisits} />
				</div>

				{/* Stats Sidebar */}
				{showStats && stats && (
					<aside className="w-96 overflow-y-auto border-l border-gray-200 bg-gray-50 p-6">
						<StatsPanel stats={stats} />
					</aside>
				)}
			</div>

			{/* 필터링 결과 안내 */}
			{filteredVisits.length < visits.length && (
				<div className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full border border-gray-200 bg-white px-4 py-2 shadow-lg">
					<p className="text-sm text-gray-600">
						<span className="font-semibold text-primary-500">{filteredVisits.length}</span>/
						{visits.length}개 표시 중
					</p>
				</div>
			)}
		</div>
	);
}
