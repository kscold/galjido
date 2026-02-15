'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Upload, Map, Sparkles, User } from 'lucide-react';

/**
 * 모바일 햄버거 메뉴
 */
export default function MobileNav() {
	const [isOpen, setIsOpen] = useState(false);

	const navItems = [
		{ href: '/upload', icon: Upload, label: '사진 분석' },
		{ href: '/map', icon: Map, label: '내 지도' },
		{ href: '/recommend', icon: Sparkles, label: 'AI 추천' },
		{ href: '/profile', icon: User, label: '내 취향' },
	];

	return (
		<>
			{/* 햄버거 버튼 */}
			<button
				onClick={() => setIsOpen(true)}
				className="inline-flex items-center justify-center rounded-lg p-2 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900 md:hidden"
				aria-label="메뉴 열기"
			>
				<Menu className="h-6 w-6" />
			</button>

			{/* 모바일 메뉴 오버레이 */}
			{isOpen && (
				<>
					{/* 배경 오버레이 */}
					<div
						className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm md:hidden"
						onClick={() => setIsOpen(false)}
					/>

					{/* 메뉴 패널 */}
					<div className="fixed inset-y-0 right-0 z-50 w-64 bg-white shadow-2xl md:hidden">
						{/* 헤더 */}
						<div className="flex items-center justify-between border-b border-gray-200 p-4">
							<span className="text-lg font-bold text-gray-900">메뉴</span>
							<button
								onClick={() => setIsOpen(false)}
								className="rounded-lg p-2 text-gray-500 transition-colors hover:bg-gray-100"
								aria-label="메뉴 닫기"
							>
								<X className="h-5 w-5" />
							</button>
						</div>

						{/* 네비게이션 링크 */}
						<nav className="p-4">
							<ul className="space-y-2">
								{navItems.map((item) => {
									const Icon = item.icon;
									return (
										<li key={item.href}>
											<Link
												href={item.href}
												onClick={() => setIsOpen(false)}
												className="flex items-center gap-3 rounded-lg px-4 py-3 text-gray-700 transition-colors hover:bg-gray-50 hover:text-gray-900"
											>
												<Icon className="h-5 w-5" />
												<span className="font-medium">{item.label}</span>
											</Link>
										</li>
									);
								})}
							</ul>
						</nav>

						{/* CTA */}
						<div className="absolute bottom-0 w-full border-t border-gray-200 p-4">
							<Link
								href="/upload"
								onClick={() => setIsOpen(false)}
								className="block w-full rounded-full bg-gray-900 py-3 text-center font-semibold text-white transition-colors hover:bg-gray-800"
							>
								시작하기
							</Link>
						</div>
					</div>
				</>
			)}
		</>
	);
}
