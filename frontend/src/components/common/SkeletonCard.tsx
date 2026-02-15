/**
 * 스켈레톤 카드 컴포넌트
 * 로딩 중 표시되는 플레이스홀더 카드
 */
export default function SkeletonCard() {
	return (
		<div className="animate-pulse rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
			{/* 헤더 */}
			<div className="mb-4 flex items-start justify-between">
				<div className="flex-1">
					{/* 제목 */}
					<div className="mb-2 h-6 w-3/4 rounded-lg bg-gray-200" />
					{/* 부제목 */}
					<div className="h-4 w-1/2 rounded-lg bg-gray-100" />
				</div>
				{/* 아이콘 */}
				<div className="h-10 w-10 rounded-full bg-gray-200" />
			</div>

			{/* 본문 */}
			<div className="space-y-2">
				<div className="h-4 w-full rounded-lg bg-gray-100" />
				<div className="h-4 w-5/6 rounded-lg bg-gray-100" />
				<div className="h-4 w-4/6 rounded-lg bg-gray-100" />
			</div>

			{/* 푸터 */}
			<div className="mt-4 flex items-center gap-2">
				<div className="h-8 w-20 rounded-lg bg-gray-200" />
				<div className="h-8 w-24 rounded-lg bg-gray-200" />
			</div>
		</div>
	);
}
