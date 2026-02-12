'use client';

import { useEffect, useState } from 'react';
import { Calendar, ChevronRight, MapPin, Star, X } from 'lucide-react';
import { CustomOverlayMap, Map, MapMarker } from 'react-kakao-maps-sdk';
import type { Visit } from '@/types';

interface VisitMapProps {
	visits: Visit[];
	onMarkerClick?: (visit: Visit) => void;
}

interface MapCenter {
	lat: number;
	lng: number;
}

export default function VisitMap({ visits, onMarkerClick }: VisitMapProps) {
	const [selectedVisit, setSelectedVisit] = useState<Visit | null>(null);
	const [center, setCenter] = useState<MapCenter>({ lat: 37.5665, lng: 126.978 }); // 서울 기본
	const [level, setLevel] = useState(8);

	// 첫 방문 기록 중심으로 지도 이동
	useEffect(() => {
		if (visits.length > 0) {
			const firstVisit = visits[0];
			setCenter({
				lat: firstVisit.latitude,
				lng: firstVisit.longitude,
			});
			setLevel(7);
		}
	}, [visits]);

	const handleMarkerClick = (visit: Visit) => {
		setSelectedVisit(visit);
		if (onMarkerClick) {
			onMarkerClick(visit);
		}
	};

	// 카테고리별 마커 색상
	const getMarkerColor = (foodType?: string) => {
		if (!foodType) return '#10b981'; // primary-500
		const colorMap: Record<string, string> = {
			한식: '#059669',
			일식: '#f97316',
			중식: '#ef4444',
			양식: '#8b5cf6',
			카페: '#ec4899',
			분식: '#f59e0b',
		};
		return colorMap[foodType] || '#10b981';
	};

	return (
		<div className="relative h-full w-full">
			<Map
				center={center}
				level={level}
				style={{ width: '100%', height: '100%' }}
				onCreate={(map) => {
					// 지도 줌 변경 이벤트
					window.kakao?.maps.event.addListener(map, 'zoom_changed', () => {
						setLevel(map.getLevel());
					});
				}}
			>
				{visits.map((visit) => (
					<MapMarker
						key={visit.id}
						position={{
							lat: visit.latitude,
							lng: visit.longitude,
						}}
						onClick={() => handleMarkerClick(visit)}
						image={{
							src: `data:image/svg+xml,${encodeURIComponent(`
								<svg width="40" height="48" viewBox="0 0 40 48" fill="none" xmlns="http://www.w3.org/2000/svg">
									<path d="M20 0C8.954 0 0 8.954 0 20c0 14 20 28 20 28s20-14 20-28c0-11.046-8.954-20-20-20z" fill="${getMarkerColor(visit.foodType)}"/>
									<circle cx="20" cy="20" r="8" fill="white"/>
								</svg>
							`)}`,
							size: { width: 40, height: 48 },
							options: { offset: { x: 20, y: 48 } },
						}}
					/>
				))}

				{/* 선택된 방문 기록 오버레이 */}
				{selectedVisit && (
					<CustomOverlayMap
						position={{
							lat: selectedVisit.latitude,
							lng: selectedVisit.longitude,
						}}
						yAnchor={2.2}
					>
						<div className="relative animate-fade-in">
							{/* 말풍선 꼬리 */}
							<div className="absolute left-1/2 top-full h-0 w-0 -translate-x-1/2 border-l-8 border-r-8 border-t-8 border-l-transparent border-r-transparent border-t-white" />

							{/* 카드 */}
							<div className="w-72 overflow-hidden rounded-xl border border-gray-200 bg-white shadow-xl">
								{/* 사진 */}
								{selectedVisit.photoUrl && (
									<div className="relative h-40 overflow-hidden bg-gray-100">
										<img
											src={selectedVisit.photoUrl}
											alt={selectedVisit.placeName}
											className="h-full w-full object-cover"
										/>
									</div>
								)}

								{/* 정보 */}
								<div className="p-4">
									<div className="mb-2 flex items-start justify-between">
										<div className="flex-1">
											<h3 className="font-bold text-gray-900">{selectedVisit.placeName}</h3>
											<p className="mt-1 text-xs text-gray-500">{selectedVisit.address}</p>
										</div>
										<button
											onClick={() => setSelectedVisit(null)}
											className="ml-2 rounded-full p-1 hover:bg-gray-100"
										>
											<X className="h-4 w-4 text-gray-400" />
										</button>
									</div>

									{/* 메타 정보 */}
									<div className="mt-3 flex flex-wrap gap-2">
										{selectedVisit.foodType && (
											<span className="inline-flex items-center gap-1 rounded-full bg-primary-50 px-2.5 py-1 text-xs font-medium text-primary-700">
												<MapPin className="h-3 w-3" />
												{selectedVisit.foodType}
											</span>
										)}
										{selectedVisit.satisfactionScore && (
											<span className="inline-flex items-center gap-1 rounded-full bg-yellow-50 px-2.5 py-1 text-xs font-medium text-yellow-700">
												<Star className="h-3 w-3" />
												{selectedVisit.satisfactionScore.toFixed(1)}
											</span>
										)}
										<span className="inline-flex items-center gap-1 rounded-full bg-gray-50 px-2.5 py-1 text-xs font-medium text-gray-600">
											<Calendar className="h-3 w-3" />
											{new Date(selectedVisit.visitedAt).toLocaleDateString('ko-KR', {
												year: 'numeric',
												month: 'long',
												day: 'numeric',
											})}
										</span>
									</div>

									{/* 상세보기 버튼 */}
									<button className="mt-3 flex w-full items-center justify-center gap-1 rounded-lg bg-gray-50 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-100">
										상세보기
										<ChevronRight className="h-4 w-4" />
									</button>
								</div>
							</div>
						</div>
					</CustomOverlayMap>
				)}
			</Map>

			{/* 지도 컨트롤 */}
			<div className="absolute bottom-6 right-6 flex flex-col gap-2">
				<button
					onClick={() => setLevel((prev) => Math.max(prev - 1, 1))}
					className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white shadow-lg transition-all hover:bg-gray-50 active:scale-95"
					title="확대"
				>
					<span className="text-lg font-bold text-gray-700">+</span>
				</button>
				<button
					onClick={() => setLevel((prev) => Math.min(prev + 1, 14))}
					className="flex h-10 w-10 items-center justify-center rounded-full border border-gray-200 bg-white shadow-lg transition-all hover:bg-gray-50 active:scale-95"
					title="축소"
				>
					<span className="text-lg font-bold text-gray-700">−</span>
				</button>
			</div>

			{/* 방문 개수 표시 */}
			<div className="absolute left-6 top-6 rounded-full border border-gray-200 bg-white px-4 py-2 shadow-lg">
				<p className="text-sm font-semibold text-gray-700">
					<span className="text-primary-500">{visits.length}</span>개의 방문 기록
				</p>
			</div>
		</div>
	);
}
