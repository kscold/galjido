'use client';

import Link from 'next/link';
import { MapPin } from 'lucide-react';

export default function Header() {
	return (
		<header className="fixed top-0 z-50 w-full border-b border-gray-100 bg-white/80 backdrop-blur-xl">
			<div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
				{/* Logo */}
				<Link href="/" className="flex items-center gap-2">
					<div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-500 shadow-sm">
						<MapPin className="h-5 w-5 text-white" strokeWidth={2.5} />
					</div>
					<span className="text-xl font-bold tracking-tight text-gray-900">갈지도</span>
				</Link>

				{/* Nav */}
				<nav className="hidden items-center gap-8 md:flex">
					<Link
						href="/upload"
						className="text-sm font-medium text-gray-500 transition-colors hover:text-gray-900"
					>
						사진 업로드
					</Link>
					<Link
						href="/map"
						className="text-sm font-medium text-gray-500 transition-colors hover:text-gray-900"
					>
						내 지도
					</Link>
					<Link
						href="/recommend"
						className="text-sm font-medium text-gray-500 transition-colors hover:text-gray-900"
					>
						AI 추천
					</Link>
				</nav>

				{/* CTA */}
				<div className="flex items-center gap-3">
					<Link
						href="/upload"
						className="inline-block rounded-full bg-primary-500 px-5 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-primary-600 hover:shadow-md active:scale-95"
					>
						시작하기
					</Link>
				</div>
			</div>
		</header>
	);
}
