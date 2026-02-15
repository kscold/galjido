'use client';

import { useState } from 'react';
import { DollarSign, Loader2, MapPin, Sparkles, Users } from 'lucide-react';
import { toast } from '@/lib/toast';
import type { RecommendRequest } from '@/types';

interface RecommendFormProps {
	onSubmit: (request: RecommendRequest) => Promise<void>;
	loading?: boolean;
}

const COMPANIONS = [
	{ value: 'alone' as const, label: '혼자', icon: '🙋' },
	{ value: 'couple' as const, label: '커플', icon: '💑' },
	{ value: 'friends' as const, label: '친구들', icon: '👥' },
];

const MOODS = [
	{ value: '조용한', label: '조용한', desc: '편안하게 대화하기 좋은' },
	{ value: '활기찬', label: '활기찬', desc: '에너지 넘치는' },
	{ value: '분위기 있는', label: '분위기 있는', desc: '특별한 순간을 위한' },
	{ value: '캐주얼한', label: '캐주얼한', desc: '부담없이 편한' },
];

export default function RecommendForm({ onSubmit, loading }: RecommendFormProps) {
	const [companion, setCompanion] = useState<RecommendRequest['companion']>('alone');
	const [mood, setMood] = useState<string>('');
	const [budgetMin, setBudgetMin] = useState<number>(10000);
	const [budgetMax, setBudgetMax] = useState<number>(30000);
	const [useCurrentLocation, setUseCurrentLocation] = useState(true);
	const [location, setLocation] = useState<{ lat: number; lng: number } | null>(null);
	const [gettingLocation, setGettingLocation] = useState(false);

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

		// 현재 위치 사용 시 위치 가져오기
		let currentLocation = location;
		if (useCurrentLocation && !currentLocation) {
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

		// 위치가 없으면 기본값 (서울 시청)
		const finalLocation = currentLocation || { lat: 37.5665, lng: 126.978 };

		await onSubmit({
			latitude: finalLocation.lat,
			longitude: finalLocation.lng,
			companion,
			mood: mood || undefined,
			budgetMin,
			budgetMax,
		});
	};

	return (
		<form onSubmit={handleSubmit} className="space-y-8">
			{/* 누구랑 */}
			<div>
				<label className="mb-3 block text-sm font-semibold text-gray-900">
					<Users className="mb-1 inline h-4 w-4" /> 누구랑 갈까요?
				</label>
				<div className="grid grid-cols-3 gap-3">
					{COMPANIONS.map((item) => (
						<button
							key={item.value}
							type="button"
							onClick={() => setCompanion(item.value)}
							className={`
                flex flex-col items-center gap-2 rounded-xl border-2 p-4 transition-all
                ${
									companion === item.value
										? 'border-primary-500 bg-primary-50'
										: 'border-gray-200 bg-white hover:border-gray-300'
								}
              `}
						>
							<span className="text-3xl">{item.icon}</span>
							<span
								className={`text-sm font-medium ${
									companion === item.value ? 'text-primary-700' : 'text-gray-700'
								}`}
							>
								{item.label}
							</span>
						</button>
					))}
				</div>
			</div>

			{/* 어디서 */}
			<div>
				<label className="mb-3 block text-sm font-semibold text-gray-900">
					<MapPin className="mb-1 inline h-4 w-4" /> 어디서 먹을까요?
				</label>
				<div className="space-y-3">
					<label className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-4 cursor-pointer hover:bg-gray-50">
						<input
							type="radio"
							checked={useCurrentLocation}
							onChange={() => setUseCurrentLocation(true)}
							className="h-4 w-4 text-primary-500"
						/>
						<div className="flex-1">
							<p className="font-medium text-gray-900">현재 위치</p>
							<p className="text-xs text-gray-500">GPS로 현재 위치를 기준으로 추천</p>
						</div>
						{gettingLocation && <Loader2 className="h-4 w-4 animate-spin text-primary-500" />}
					</label>

					<label className="flex items-center gap-3 rounded-xl border border-gray-200 bg-white p-4 cursor-pointer hover:bg-gray-50 opacity-50">
						<input
							type="radio"
							checked={!useCurrentLocation}
							onChange={() => setUseCurrentLocation(false)}
							disabled
							className="h-4 w-4 text-primary-500"
						/>
						<div className="flex-1">
							<p className="font-medium text-gray-900">지도에서 선택</p>
							<p className="text-xs text-gray-500">준비 중입니다</p>
						</div>
					</label>
				</div>
			</div>

			{/* 분위기 */}
			<div>
				<label className="mb-3 block text-sm font-semibold text-gray-900">
					<Sparkles className="mb-1 inline h-4 w-4" /> 어떤 분위기? (선택)
				</label>
				<div className="grid grid-cols-2 gap-3">
					{MOODS.map((item) => (
						<button
							key={item.value}
							type="button"
							onClick={() => setMood(mood === item.value ? '' : item.value)}
							className={`
                rounded-xl border-2 p-4 text-left transition-all
                ${
									mood === item.value
										? 'border-secondary-500 bg-secondary-50'
										: 'border-gray-200 bg-white hover:border-gray-300'
								}
              `}
						>
							<p
								className={`font-medium ${
									mood === item.value ? 'text-secondary-700' : 'text-gray-900'
								}`}
							>
								{item.label}
							</p>
							<p className="mt-1 text-xs text-gray-500">{item.desc}</p>
						</button>
					))}
				</div>
			</div>

			{/* 예산 */}
			<div>
				<label className="mb-3 block text-sm font-semibold text-gray-900">
					<DollarSign className="mb-1 inline h-4 w-4" /> 예산 (1인 기준)
				</label>
				<div className="rounded-xl border border-gray-200 bg-white p-4">
					<div className="mb-4 flex items-center justify-between">
						<span className="text-sm text-gray-600">최소</span>
						<span className="font-semibold text-gray-900">{budgetMin.toLocaleString()}원</span>
					</div>
					<input
						type="range"
						min="5000"
						max="50000"
						step="5000"
						value={budgetMin}
						onChange={(e) => {
							const value = parseInt(e.target.value);
							setBudgetMin(value);
							if (value > budgetMax) {
								setBudgetMax(value);
							}
						}}
						className="mb-4 w-full"
					/>

					<div className="mb-4 flex items-center justify-between">
						<span className="text-sm text-gray-600">최대</span>
						<span className="font-semibold text-gray-900">{budgetMax.toLocaleString()}원</span>
					</div>
					<input
						type="range"
						min="5000"
						max="100000"
						step="5000"
						value={budgetMax}
						onChange={(e) => {
							const value = parseInt(e.target.value);
							setBudgetMax(value);
							if (value < budgetMin) {
								setBudgetMin(value);
							}
						}}
						className="w-full"
					/>

					<div className="mt-4 rounded-lg bg-gray-50 p-3 text-center">
						<p className="text-sm text-gray-600">
							<span className="font-bold text-primary-500">{budgetMin.toLocaleString()}원</span> ~{' '}
							<span className="font-bold text-primary-500">{budgetMax.toLocaleString()}원</span>
						</p>
					</div>
				</div>
			</div>

			{/* Submit */}
			<button
				type="submit"
				disabled={loading || (useCurrentLocation && gettingLocation)}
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
						AI 추천 받기
					</span>
				)}
			</button>
		</form>
	);
}
