'use client';

import { Calendar, MapPin, Star, TrendingUp } from 'lucide-react';
import type { VisitStats } from '@/types';

interface StatsPanelProps {
	stats: VisitStats;
}

export default function StatsPanel({ stats }: StatsPanelProps) {
	const topCategories = Object.entries(stats.categoryBreakdown)
		.sort(([, a], [, b]) => b - a)
		.slice(0, 5);

	const topAreas = Object.entries(stats.areaBreakdown)
		.sort(([, a], [, b]) => b - a)
		.slice(0, 5);

	return (
		<div className="space-y-6">
			{/* 전체 통계 */}
			<div className="grid grid-cols-2 gap-4">
				<div className="rounded-xl border border-gray-200 bg-white p-4">
					<div className="mb-2 flex items-center gap-2 text-sm text-gray-500">
						<MapPin className="h-4 w-4" />총 방문
					</div>
					<p className="text-2xl font-bold text-gray-900">
						{stats.totalVisits}
						<span className="ml-1 text-sm font-normal text-gray-500">곳</span>
					</p>
				</div>

				<div className="rounded-xl border border-gray-200 bg-white p-4">
					<div className="mb-2 flex items-center gap-2 text-sm text-gray-500">
						<Star className="h-4 w-4" />
						평균 만족도
					</div>
					<p className="text-2xl font-bold text-gray-900">
						{stats.avgSatisfaction.toFixed(1)}
						<span className="ml-1 text-sm font-normal text-gray-500">/ 5.0</span>
					</p>
				</div>
			</div>

			{/* 카테고리별 */}
			<div className="rounded-xl border border-gray-200 bg-white p-4">
				<div className="mb-3 flex items-center gap-2">
					<TrendingUp className="h-4 w-4 text-primary-500" />
					<h3 className="font-semibold text-gray-900">자주 가는 음식 종류</h3>
				</div>
				<div className="space-y-2">
					{topCategories.map(([category, count]) => {
						const percentage = (count / stats.totalVisits) * 100;
						return (
							<div key={category}>
								<div className="mb-1 flex items-center justify-between text-sm">
									<span className="font-medium text-gray-700">{category}</span>
									<span className="text-gray-500">
										{count}회 ({percentage.toFixed(0)}%)
									</span>
								</div>
								<div className="h-2 overflow-hidden rounded-full bg-gray-100">
									<div
										className="h-full bg-primary-500 transition-all"
										style={{ width: `${percentage}%` }}
									/>
								</div>
							</div>
						);
					})}
				</div>
			</div>

			{/* 지역별 */}
			<div className="rounded-xl border border-gray-200 bg-white p-4">
				<div className="mb-3 flex items-center gap-2">
					<MapPin className="h-4 w-4 text-accent-500" />
					<h3 className="font-semibold text-gray-900">주요 방문 지역</h3>
				</div>
				<div className="space-y-2">
					{topAreas.map(([area, count]) => {
						const percentage = (count / stats.totalVisits) * 100;
						return (
							<div key={area}>
								<div className="mb-1 flex items-center justify-between text-sm">
									<span className="font-medium text-gray-700">{area}</span>
									<span className="text-gray-500">
										{count}회 ({percentage.toFixed(0)}%)
									</span>
								</div>
								<div className="h-2 overflow-hidden rounded-full bg-gray-100">
									<div
										className="h-full bg-accent-500 transition-all"
										style={{ width: `${percentage}%` }}
									/>
								</div>
							</div>
						);
					})}
				</div>
			</div>

			{/* 최근 방문 */}
			<div className="rounded-xl border border-gray-200 bg-white p-4">
				<div className="mb-3 flex items-center gap-2">
					<Calendar className="h-4 w-4 text-secondary-500" />
					<h3 className="font-semibold text-gray-900">최근 방문</h3>
				</div>
				<div className="space-y-3">
					{stats.recentVisits.slice(0, 5).map((visit) => (
						<div key={visit.id} className="flex items-start gap-3 rounded-lg bg-gray-50 p-3">
							{visit.photoUrl && (
								<img
									src={visit.photoUrl}
									alt={visit.placeName}
									className="h-12 w-12 rounded-lg object-cover"
								/>
							)}
							<div className="flex-1 min-w-0">
								<p className="truncate font-medium text-gray-900">{visit.placeName}</p>
								<p className="truncate text-xs text-gray-500">
									{new Date(visit.visitedAt).toLocaleDateString('ko-KR')} •{' '}
									{visit.foodType || '미분류'}
								</p>
							</div>
						</div>
					))}
				</div>
			</div>
		</div>
	);
}
