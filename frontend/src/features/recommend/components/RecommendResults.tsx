'use client';

import { DollarSign, MapPin, Navigation, Share2, Star } from 'lucide-react';
import type { RecommendResponse } from '@/types';

interface RecommendResultsProps {
	results: RecommendResponse;
	onReset: () => void;
}

export default function RecommendResults({ results, onReset }: RecommendResultsProps) {
	return (
		<div className="space-y-6">
			{/* Course Description */}
			{results.courseDescription && (
				<div className="rounded-xl border border-secondary-200 bg-gradient-to-br from-secondary-50 to-purple-50 p-6">
					<div className="mb-3 flex items-center gap-2">
						<div className="rounded-full bg-secondary-500 p-2">
							<Star className="h-4 w-4 text-white" />
						</div>
						<h3 className="font-bold text-gray-900">AI 추천 코스</h3>
					</div>
					<p className="leading-relaxed text-gray-700">{results.courseDescription}</p>

					{/* Weather & Time */}
					{(results.weather || results.timeOfDay) && (
						<div className="mt-4 flex gap-3 text-sm text-gray-600">
							{results.weather && (
								<span className="rounded-full bg-white/60 px-3 py-1">🌤️ {results.weather}</span>
							)}
							{results.timeOfDay && (
								<span className="rounded-full bg-white/60 px-3 py-1">🕐 {results.timeOfDay}</span>
							)}
						</div>
					)}
				</div>
			)}

			{/* Recommendations */}
			<div className="space-y-4">
				{results.recommendations.map((place, index) => (
					<div
						key={index}
						className="group overflow-hidden rounded-xl border border-gray-200 bg-white shadow-sm transition-all hover:shadow-lg"
					>
						<div className="flex items-start gap-4 p-5">
							{/* Rank Badge */}
							<div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-gradient-to-br from-primary-500 to-secondary-500 text-lg font-bold text-white">
								{index + 1}
							</div>

							{/* Info */}
							<div className="flex-1 min-w-0">
								<h3 className="mb-2 text-lg font-bold text-gray-900">{place.placeName}</h3>

								<div className="mb-3 flex flex-wrap items-center gap-3 text-sm">
									<span className="inline-flex items-center gap-1 text-gray-600">
										<MapPin className="h-4 w-4" />
										{place.address}
									</span>
									{place.distance && (
										<span className="inline-flex items-center gap-1 text-primary-600">
											<Navigation className="h-4 w-4" />
											{place.distance.toFixed(1)}km
										</span>
									)}
								</div>

								{/* Badges */}
								<div className="mb-3 flex flex-wrap gap-2">
									<span className="inline-flex items-center gap-1 rounded-full bg-primary-50 px-3 py-1 text-xs font-medium text-primary-700">
										{place.category}
									</span>
									{place.estimatedPrice && (
										<span className="inline-flex items-center gap-1 rounded-full bg-accent-50 px-3 py-1 text-xs font-medium text-accent-700">
											<DollarSign className="h-3 w-3" />
											{place.estimatedPrice.toLocaleString()}원
										</span>
									)}
								</div>

								{/* Reason */}
								<div className="rounded-lg bg-gray-50 p-3">
									<p className="text-sm font-medium text-gray-700">💡 추천 이유</p>
									<p className="mt-1 text-sm leading-relaxed text-gray-600">{place.reason}</p>
								</div>
							</div>

							{/* Actions */}
							<div className="flex shrink-0 flex-col gap-2">
								<button className="rounded-lg bg-primary-500 px-4 py-2 text-sm font-semibold text-white transition-all hover:bg-primary-600">
									지도보기
								</button>
								<button className="rounded-lg border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 transition-all hover:bg-gray-50">
									<Share2 className="inline h-4 w-4" />
								</button>
							</div>
						</div>
					</div>
				))}
			</div>

			{/* Actions */}
			<div className="flex gap-3">
				<button
					onClick={onReset}
					className="flex-1 rounded-xl border border-gray-200 bg-white py-3 font-semibold text-gray-700 transition-all hover:bg-gray-50"
				>
					다시 추천받기
				</button>
				<button className="flex-1 rounded-xl bg-primary-500 py-3 font-semibold text-white transition-all hover:bg-primary-600">
					내 지도에 저장
				</button>
			</div>
		</div>
	);
}
