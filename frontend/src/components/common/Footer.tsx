import Link from 'next/link';
import GaljidoLogo from './GaljidoLogo';

export default function Footer() {
	return (
		<footer className="border-t border-gray-100 bg-white">
			<div className="mx-auto max-w-6xl px-6 py-16">
				<div className="flex flex-col items-center gap-6 md:flex-row md:items-start md:justify-between">
					{/* Brand */}
					<div className="flex flex-col items-center gap-3 md:items-start">
						<Link href="/" className="flex items-center gap-2.5">
							<GaljidoLogo size={28} />
							<span className="text-lg font-extrabold text-gray-900">갈지도</span>
						</Link>
						<p className="text-sm text-gray-400">
							사진만 올리면 나만의 맛집 지도가 완성됩니다
						</p>
					</div>

					{/* Links */}
					<div className="flex gap-8 text-sm">
						<div className="flex flex-col gap-2.5">
							<span className="text-xs font-semibold uppercase tracking-wider text-gray-400">
								서비스
							</span>
							<Link href="/upload" className="text-gray-500 transition-colors hover:text-gray-900">
								사진 분석
							</Link>
							<Link href="/map" className="text-gray-500 transition-colors hover:text-gray-900">
								내 지도
							</Link>
							<Link href="/recommend" className="text-gray-500 transition-colors hover:text-gray-900">
								AI 추천
							</Link>
						</div>
					</div>
				</div>

				<div className="mt-12 border-t border-gray-100 pt-6 text-center">
					<p className="text-xs text-gray-300">
						&copy; 2025 갈지도. AI 기반 맛집 추천 서비스.
					</p>
				</div>
			</div>
		</footer>
	);
}
