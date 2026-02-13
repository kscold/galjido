'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import dynamic from 'next/dynamic';
import { ArrowLeft, Download, Loader2, MapPin } from 'lucide-react';
import { shareApi } from '@/lib/api';
import type { Visit } from '@/types';

const VisitMap = dynamic(() => import('@/features/map/components/VisitMap'), {
	ssr: false,
	loading: () => (
		<div className="flex h-full items-center justify-center bg-gray-100">
			<Loader2 className="h-8 w-8 animate-spin text-primary-500" />
		</div>
	),
});

export default function SharePage() {
	const router = useRouter();
	const params = useParams();
	const userId = Number(params.userId);

	const [visits, setVisits] = useState<Visit[]>([]);
	const [shareCardUrl, setShareCardUrl] = useState<string | null>(null);
	const [loading, setLoading] = useState(true);
	const [generatingCard, setGeneratingCard] = useState(false);

	useEffect(() => {
		fetchSharedVisits();
	}, [userId]);

	const fetchSharedVisits = async () => {
		try {
			const response = await shareApi.getSharedVisits(userId);
			setVisits(response.data);
		} catch (error) {
			console.error('공유 지도 조회 실패:', error);
		} finally {
			setLoading(false);
		}
	};

	const handleGenerateShareCard = async () => {
		setGeneratingCard(true);
		try {
			const response = await shareApi.generateShareCard(userId);
			setShareCardUrl(response.data);
		} catch (error) {
			console.error('공유 카드 생성 실패:', error);
			alert('공유 카드 생성에 실패했습니다.');
		} finally {
			setGeneratingCard(false);
		}
	};

	if (loading) {
		return (
			<div className="flex min-h-screen items-center justify-center">
				<div className="text-center">
					<Loader2 className="mx-auto mb-4 h-12 w-12 animate-spin text-primary-500" />
					<p className="text-gray-600">공유 지도를 불러오는 중...</p>
				</div>
			</div>
		);
	}

	if (visits.length === 0) {
		return (
			<div className="flex min-h-screen items-center justify-center">
				<div className="text-center">
					<MapPin className="mx-auto h-16 w-16 text-gray-300" />
					<h2 className="mt-4 text-xl font-bold text-gray-900">
						이 사용자의 방문 기록이 없습니다
					</h2>
					<button
						onClick={() => router.push('/')}
						className="mt-6 rounded-xl bg-primary-500 px-6 py-3 font-semibold text-white transition-all hover:bg-primary-600"
					>
						홈으로
					</button>
				</div>
			</div>
		);
	}

	return (
		<div className="flex min-h-screen flex-col">
			{/* Header */}
			<header className="border-b border-gray-200 bg-white">
				<div className="mx-auto max-w-6xl px-6 py-4">
					<div className="flex items-center justify-between">
						<div className="flex items-center gap-4">
							<button
								onClick={() => router.push('/')}
								className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 transition-colors hover:text-gray-900"
							>
								<ArrowLeft className="h-4 w-4" />
								홈으로
							</button>
							<h1 className="text-xl font-bold text-gray-900">공유 맛집 지도</h1>
						</div>

						<button
							onClick={handleGenerateShareCard}
							disabled={generatingCard}
							className="inline-flex items-center gap-2 rounded-xl bg-primary-500 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-primary-600 disabled:opacity-50"
						>
							<Download className={`h-4 w-4 ${generatingCard ? 'animate-spin' : ''}`} />
							{generatingCard ? '생성 중...' : '공유 카드 만들기'}
						</button>
					</div>
				</div>
			</header>

			{/* Map */}
			<div className="flex-1">
				<VisitMap visits={visits} />
			</div>

			{/* Share Card Modal */}
			{shareCardUrl && (
				<div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-6">
					<div className="w-full max-w-2xl rounded-2xl bg-white p-6">
						<div className="mb-4 flex items-center justify-between">
							<h2 className="text-xl font-bold text-gray-900">공유 카드</h2>
							<button
								onClick={() => setShareCardUrl(null)}
								className="rounded-full p-2 hover:bg-gray-100"
							>
								✕
							</button>
						</div>

						<img
							src={shareCardUrl}
							alt="공유 카드"
							className="w-full rounded-xl border border-gray-200"
						/>

						<div className="mt-4 flex gap-3">
							<a
								href={shareCardUrl}
								download="galjido-share-card.png"
								className="flex-1 rounded-xl border border-gray-200 bg-white py-3 text-center font-semibold text-gray-700 transition-all hover:bg-gray-50"
							>
								다운로드
							</a>
							<button
								onClick={() => {
									navigator.clipboard.writeText(window.location.href);
									alert('링크가 복사되었습니다!');
								}}
								className="flex-1 rounded-xl bg-primary-500 py-3 font-semibold text-white transition-all hover:bg-primary-600"
							>
								링크 복사
							</button>
						</div>
					</div>
				</div>
			)}

			{/* Stats */}
			<div className="absolute bottom-6 right-6 rounded-xl border border-gray-200 bg-white p-4 shadow-lg">
				<p className="text-sm font-semibold text-gray-700">
					<span className="text-primary-500">{visits.length}</span>곳 방문
				</p>
			</div>
		</div>
	);
}
