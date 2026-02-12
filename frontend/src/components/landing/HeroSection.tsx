'use client';

import Link from 'next/link';
import { Camera, MapPin, Sparkles } from 'lucide-react';
import { authApi } from '@/lib/api/auth';

export default function HeroSection() {
	return (
		<section className="relative overflow-hidden pt-32 pb-20">
			{/* Background decoration */}
			<div className="absolute inset-0 -z-10">
				<div className="absolute top-20 left-1/4 h-72 w-72 rounded-full bg-primary-100 opacity-40 blur-3xl" />
				<div className="absolute top-40 right-1/4 h-64 w-64 rounded-full bg-accent-100 opacity-30 blur-3xl" />
			</div>

			<div className="mx-auto max-w-6xl px-6">
				<div className="flex flex-col items-center text-center">
					{/* Badge */}
					<div className="animate-fade-in mb-6 inline-flex items-center gap-2 rounded-full border border-primary-200 bg-primary-50 px-4 py-1.5">
						<Sparkles className="h-3.5 w-3.5 text-primary-500" />
						<span className="text-xs font-semibold text-primary-700">
							AI가 추천하는 나만의 맛집 지도
						</span>
					</div>

					{/* Title */}
					<h1 className="animate-fade-in-delay-1 max-w-3xl text-5xl font-extrabold leading-tight tracking-tight text-gray-900 md:text-6xl lg:text-7xl">
						가본 곳은 빼고
						<br />
						<span className="bg-gradient-to-r from-primary-500 to-primary-400 bg-clip-text text-transparent">
							갈지도
						</span>{' '}
						모르는 곳만
					</h1>

					{/* Subtitle */}
					<p className="animate-fade-in-delay-2 mt-6 max-w-xl text-lg leading-relaxed text-gray-500 md:text-xl">
						사진만 올리면 방문 기록이 자동으로 쌓이고,
						<br className="hidden sm:block" />
						AI가 <span className="font-semibold text-accent-500">안 가봤는데 좋아할 곳</span>을
						추천해줘요
					</p>

					{/* CTA Buttons */}
					<div className="animate-fade-in-delay-3 mt-10 flex flex-col gap-3 sm:flex-row">
						<Link
							href="/upload"
							className="animate-pulse-glow inline-flex items-center justify-center gap-2 rounded-full bg-primary-500 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-primary-500/25 transition-all hover:bg-primary-600 hover:shadow-xl hover:shadow-primary-500/30 active:scale-95"
						>
							<Camera className="h-5 w-5" />
							사진 올리고 시작하기
						</Link>
						<Link
							href="/map"
							className="inline-flex items-center justify-center gap-2 rounded-full border border-gray-200 bg-white px-8 py-3.5 text-base font-semibold text-gray-700 shadow-sm transition-all hover:border-gray-300 hover:shadow-md active:scale-95"
						>
							<MapPin className="h-5 w-5 text-primary-500" />내 지도 보기
						</Link>
					</div>

					{/* 소셜 로그인 */}
					<div className="animate-fade-in-delay-3 mt-6 flex flex-col gap-3 sm:flex-row items-center">
						<span className="text-sm text-gray-500">간편 로그인</span>
						<div className="flex gap-3">
							<button
								onClick={() => {
									window.location.href = authApi.getKakaoLoginUrl();
								}}
								className="inline-flex items-center gap-2 px-6 py-2.5 bg-[#FEE500] text-[#000000] rounded-full font-semibold hover:bg-[#FDD835] transition-colors"
							>
								<svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
									<path d="M12 3C6.5 3 2 6.6 2 11c0 2.8 1.9 5.3 4.8 6.7-.2.7-.6 2.5-.7 2.9-.1.5.2.5.4.4.3-.1 3.7-2.5 4.3-2.9.4.1.8.1 1.2.1 5.5 0 10-3.6 10-8S17.5 3 12 3z" />
								</svg>
								카카오
							</button>
							<button
								onClick={() => {
									window.location.href = authApi.getGoogleLoginUrl();
								}}
								className="inline-flex items-center gap-2 px-6 py-2.5 bg-white border border-gray-300 text-gray-700 rounded-full font-semibold hover:bg-gray-50 transition-colors"
							>
								<svg className="w-5 h-5" viewBox="0 0 24 24">
									<path
										fill="#4285F4"
										d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
									/>
									<path
										fill="#34A853"
										d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
									/>
									<path
										fill="#FBBC05"
										d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
									/>
									<path
										fill="#EA4335"
										d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
									/>
								</svg>
								Google
							</button>
						</div>
					</div>

					{/* Stats */}
					<div className="animate-fade-in-delay-3 mt-16 flex items-center gap-8 rounded-2xl border border-gray-100 bg-white px-8 py-5 shadow-sm md:gap-12">
						<div className="text-center">
							<p className="text-2xl font-bold text-primary-500">AI</p>
							<p className="mt-1 text-xs text-gray-400">사진 분석</p>
						</div>
						<div className="h-8 w-px bg-gray-100" />
						<div className="text-center">
							<p className="text-2xl font-bold text-accent-500">GPT-4o</p>
							<p className="mt-1 text-xs text-gray-400">맞춤 추천</p>
						</div>
						<div className="h-8 w-px bg-gray-100" />
						<div className="text-center">
							<p className="text-2xl font-bold text-gray-800">100%</p>
							<p className="mt-1 text-xs text-gray-400">개인화</p>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
