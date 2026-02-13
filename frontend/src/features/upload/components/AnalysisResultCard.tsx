'use client';

import { MapPin, Utensils, Sparkles, TrendingUp } from 'lucide-react';
import type { PhotoAnalysisResult } from '@/types/guest';

interface AnalysisResultCardProps {
	result: PhotoAnalysisResult;
	index: number;
}

const priceLabels: Record<string, string> = {
	'저가': '1만원 이하',
	'중가': '1~3만원',
	'고가': '3만원 이상',
};

const atmosphereColors: Record<string, string> = {
	'조용한': 'bg-blue-50 text-blue-700',
	'활기찬': 'bg-orange-50 text-orange-700',
	'로맨틱': 'bg-pink-50 text-pink-700',
	'캐주얼': 'bg-gray-100 text-gray-700',
	'고급': 'bg-amber-50 text-amber-700',
	'가정적': 'bg-green-50 text-green-700',
};

export default function AnalysisResultCard({ result, index }: AnalysisResultCardProps) {
	const satisfactionPct = result.satisfactionScore
		? Math.round(result.satisfactionScore * 100)
		: null;

	return (
		<div
			className="overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-shadow hover:shadow-md"
			style={{ animationDelay: `${index * 100}ms` }}
		>
			{/* Photo */}
			<div className="relative aspect-[4/3] bg-gray-100">
				<img
					src={result.photoUrl}
					alt={result.foodName || '분석된 사진'}
					className="h-full w-full object-cover"
				/>
				{satisfactionPct !== null && (
					<div className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-white/90 px-2.5 py-1 text-xs font-bold shadow-sm backdrop-blur">
						<TrendingUp className="h-3 w-3 text-primary-500" />
						<span className="text-gray-800">{satisfactionPct}%</span>
					</div>
				)}
			</div>

			{/* Content */}
			<div className="p-4">
				{/* Food name & type */}
				<div className="mb-2 flex items-start justify-between gap-2">
					<h3 className="text-base font-bold text-gray-900 leading-tight">
						{result.foodName || result.foodType}
					</h3>
					<span className="shrink-0 inline-flex items-center gap-1 rounded-full bg-primary-50 px-2.5 py-0.5 text-xs font-semibold text-primary-700">
						<Utensils className="h-3 w-3" />
						{result.foodType}
					</span>
				</div>

				{/* Description */}
				{result.description && (
					<p className="mb-3 text-sm text-gray-500 line-clamp-2">{result.description}</p>
				)}

				{/* Address */}
				{result.address && result.address !== '주소 없음' && (
					<div className="mb-3 flex items-center gap-1.5 text-xs text-gray-500">
						<MapPin className="h-3.5 w-3.5 shrink-0 text-gray-400" />
						<span className="truncate">{result.address}</span>
					</div>
				)}

				{/* Tags */}
				<div className="flex flex-wrap gap-1.5">
					{/* Atmosphere */}
					<span
						className={`inline-block rounded-full px-2.5 py-0.5 text-xs font-medium ${atmosphereColors[result.atmosphere] || 'bg-gray-100 text-gray-700'}`}
					>
						{result.atmosphere}
					</span>

					{/* Price */}
					<span className="inline-block rounded-full bg-emerald-50 px-2.5 py-0.5 text-xs font-medium text-emerald-700">
						{result.estimatedPrice
							? `~${result.estimatedPrice.toLocaleString()}원`
							: priceLabels[result.priceRange] || result.priceRange}
					</span>

					{/* AI tags */}
					{result.tags?.slice(0, 2).map((tag, i) => (
						<span
							key={i}
							className="inline-flex items-center gap-0.5 rounded-full bg-violet-50 px-2.5 py-0.5 text-xs font-medium text-violet-700"
						>
							<Sparkles className="h-2.5 w-2.5" />
							{tag}
						</span>
					))}
				</div>
			</div>
		</div>
	);
}
