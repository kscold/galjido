'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, Sparkles, Wand2 } from 'lucide-react';
import RecommendForm from '@/features/recommend/components/RecommendForm';
import RecommendResults from '@/features/recommend/components/RecommendResults';
import SkeletonCard from '@/components/common/SkeletonCard';
import { useRecommend } from '@/hooks';
import { authApi } from '@/lib/api/auth';
import type { RecommendRequest } from '@/types';

export default function RecommendPage() {
	const router = useRouter();
	const { recommendations, loading, error, getRecommendations, getGuestRecommendations } =
		useRecommend();
	const [showResults, setShowResults] = useState(false);

	const isLoggedIn = authApi.getToken() !== null;

	const handleSubmit = async (request: RecommendRequest) => {
		if (isLoggedIn) {
			await getRecommendations(request);
		} else {
			await getGuestRecommendations(request);
		}
		setShowResults(true);
	};

	const handleReset = () => {
		setShowResults(false);
	};

	return (
		<div className="min-h-screen bg-gradient-to-br from-gray-50 via-primary-50/30 to-secondary-50/30">
			{/* Header */}
			<header className="border-b border-gray-200 bg-white/80 backdrop-blur">
				<div className="mx-auto max-w-6xl px-6 py-4">
					<button
						onClick={() => router.back()}
						className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 transition-colors hover:text-gray-900"
					>
						<ArrowLeft className="h-4 w-4" />
						뒤로 가기
					</button>
				</div>
			</header>

			{/* Main Content */}
			<main className="mx-auto max-w-4xl px-6 py-12">
				{/* Title */}
				<div className="mb-10 text-center">
					<div className="mb-4 inline-flex items-center gap-2 rounded-full border border-secondary-200 bg-secondary-50 px-4 py-1.5">
						<Wand2 className="h-4 w-4 text-secondary-500" />
						<span className="text-sm font-semibold text-secondary-700">GPT-4o 기반 맞춤 추천</span>
					</div>
					<h1 className="text-4xl font-extrabold tracking-tight text-gray-900">오늘 뭐 먹지?</h1>
					<p className="mt-3 text-lg text-gray-500">
						AI가 당신의 취향과 상황에 맞는 완벽한 장소를 추천해드려요
					</p>
					{!isLoggedIn && (
						<p className="mt-2 text-sm text-primary-600 font-medium">
							로그인하면 방문했던 곳은 자동으로 제외돼요
						</p>
					)}
				</div>

				{/* Form or Results */}
				{loading ? (
					<div className="space-y-4">
						<div className="mb-6 text-center">
							<div className="inline-flex items-center gap-2 rounded-full bg-primary-50 px-4 py-2">
								<div className="h-4 w-4 animate-spin rounded-full border-2 border-primary-500 border-t-transparent" />
								<span className="text-sm font-medium text-primary-700">
									AI가 맞춤 추천을 생성하고 있어요...
								</span>
							</div>
						</div>
						<SkeletonCard />
						<SkeletonCard />
						<SkeletonCard />
					</div>
				) : (
					<div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
						{!showResults || !recommendations ? (
							<RecommendForm onSubmit={handleSubmit} loading={loading} />
						) : (
							<RecommendResults results={recommendations} onReset={handleReset} />
						)}

						{error && (
							<div className="mt-6 rounded-lg bg-red-50 p-4 text-sm text-red-800">
								{error.message}
							</div>
						)}
					</div>
				)}

				{/* Info */}
				{!showResults && (
					<div className="mt-8 rounded-xl border border-gray-200 bg-white p-6">
						<div className="mb-4 flex items-center gap-2">
							<Sparkles className="h-5 w-5 text-secondary-500" />
							<h3 className="font-bold text-gray-900">AI가 이렇게 추천해요</h3>
						</div>
						<div className="grid gap-4 md:grid-cols-2">
							<div>
								<h4 className="mb-1 font-semibold text-gray-900">맞춤 취향 반영</h4>
								<p className="text-sm text-gray-600">
									{isLoggedIn
										? '그동안 쌓인 방문 기록을 분석해 선호하는 음식 종류와 분위기를 파악합니다'
										: '조건에 맞는 주변 맛집을 AI가 엄선해 추천합니다'}
								</p>
							</div>
							<div>
								<h4 className="mb-1 font-semibold text-gray-900">가본 곳 제외</h4>
								<p className="text-sm text-gray-600">
									{isLoggedIn
										? '이미 방문한 장소는 자동으로 제외하고, 새로운 곳만 추천해드립니다'
										: '로그인하면 이미 방문한 곳을 자동으로 제외해드려요'}
								</p>
							</div>
							<div>
								<h4 className="mb-1 font-semibold text-gray-900">날씨와 시간 고려</h4>
								<p className="text-sm text-gray-600">
									현재 날씨와 시간대를 고려해 가장 적합한 장소를 제안합니다
								</p>
							</div>
							<div>
								<h4 className="mb-1 font-semibold text-gray-900">코스 추천</h4>
								<p className="text-sm text-gray-600">
									여러 장소를 방문할 때 효율적인 동선까지 함께 제안해드립니다
								</p>
							</div>
						</div>
					</div>
				)}
			</main>
		</div>
	);
}
