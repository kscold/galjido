'use client';

import Link from 'next/link';
import GaljidoLogo from './GaljidoLogo';
import MobileNav from './MobileNav';

export default function Header() {
	return (
		<header className="fixed top-0 z-50 w-full border-b border-gray-100/80 bg-white/80 backdrop-blur-xl">
			<div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
				{/* Logo */}
				<Link href="/" className="group flex items-center gap-2.5">
					<GaljidoLogo size={32} className="transition-transform group-hover:scale-105" />
					<span className="text-xl font-extrabold tracking-tight text-gray-900">
						갈지도
					</span>
				</Link>

				{/* Nav */}
				<nav className="hidden items-center gap-1 md:flex">
					<Link
						href="/upload"
						className="rounded-lg px-3.5 py-2 text-sm font-medium text-gray-500 transition-colors hover:bg-gray-50 hover:text-gray-900"
					>
						사진 분석
					</Link>
					<Link
						href="/map"
						className="rounded-lg px-3.5 py-2 text-sm font-medium text-gray-500 transition-colors hover:bg-gray-50 hover:text-gray-900"
					>
						내 지도
					</Link>
					<Link
						href="/recommend"
						className="rounded-lg px-3.5 py-2 text-sm font-medium text-gray-500 transition-colors hover:bg-gray-50 hover:text-gray-900"
					>
						AI 추천
					</Link>
					<Link
						href="/profile"
						className="rounded-lg px-3.5 py-2 text-sm font-medium text-gray-500 transition-colors hover:bg-gray-50 hover:text-gray-900"
					>
						내 취향
					</Link>
				</nav>

				{/* Desktop CTA */}
				<Link
					href="/upload"
					className="hidden items-center rounded-full bg-gray-900 px-5 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-gray-800 hover:shadow-md active:scale-[0.97] md:inline-flex"
				>
					시작하기
				</Link>

				{/* Mobile Menu */}
				<MobileNav />
			</div>
		</header>
	);
}
