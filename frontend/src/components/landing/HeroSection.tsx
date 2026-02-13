'use client';

import Link from 'next/link';
import { Camera, MapPin, Sparkles } from 'lucide-react';
import { authApi } from '@/lib/api/auth';
import GaljidoLogo from '@/components/common/GaljidoLogo';

export default function HeroSection() {
	return (
		<section className="relative overflow-hidden pt-32 pb-24">
			{/* Background */}
			<div className="absolute inset-0 -z-10">
				<div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_50%_-20%,rgba(16,185,129,0.08),transparent)]" />
				<div className="absolute top-32 left-[15%] h-80 w-80 rounded-full bg-primary-200/30 blur-[100px]" />
				<div className="absolute top-48 right-[15%] h-64 w-64 rounded-full bg-accent-200/20 blur-[80px]" />
				<div className="absolute bottom-0 left-1/2 h-40 w-[600px] -translate-x-1/2 rounded-full bg-secondary-200/10 blur-[60px]" />
			</div>

			<div className="mx-auto max-w-6xl px-6">
				<div className="flex flex-col items-center text-center">
					{/* Badge */}
					<div className="animate-fade-in mb-8 inline-flex items-center gap-2.5 rounded-full border border-primary-200/60 bg-primary-50/80 px-4 py-2 backdrop-blur-sm">
						<Sparkles className="h-3.5 w-3.5 text-primary-500" />
						<span className="text-xs font-semibold text-primary-700 tracking-wide">
							AI가 추천하는 나만의 맛집 지도
						</span>
					</div>

					{/* Title */}
					<h1 className="animate-fade-in-delay-1 max-w-3xl text-5xl font-extrabold leading-[1.1] tracking-tight text-gray-900 md:text-6xl lg:text-7xl">
						가본 곳은 빼고
						<br />
						<span className="relative inline-block">
							<span className="bg-gradient-to-r from-primary-600 via-primary-500 to-primary-400 bg-clip-text text-transparent">
								갈지도
							</span>
							<svg className="absolute -bottom-2 left-0 w-full" height="8" viewBox="0 0 200 8" fill="none">
								<path d="M2 6C50 2 150 2 198 6" stroke="url(#underline-grad)" strokeWidth="3" strokeLinecap="round" />
								<defs>
									<linearGradient id="underline-grad" x1="0" x2="200" gradientUnits="userSpaceOnUse">
										<stop stopColor="#10b981" stopOpacity="0.6" />
										<stop offset="1" stopColor="#34d399" stopOpacity="0.2" />
									</linearGradient>
								</defs>
							</svg>
						</span>{' '}
						모르는 곳만
					</h1>

					{/* Subtitle */}
					<p className="animate-fade-in-delay-2 mt-7 max-w-lg text-lg leading-relaxed text-gray-500 md:text-xl">
						사진만 올리면 방문 기록이 자동으로 쌓이고,
						<br className="hidden sm:block" />
						AI가 <span className="font-semibold text-gray-700">안 가봤는데 좋아할 곳</span>을
						추천해줘요
					</p>

					{/* CTA Buttons */}
					<div className="animate-fade-in-delay-3 mt-10 flex flex-col gap-3 sm:flex-row">
						<Link
							href="/upload"
							className="group inline-flex items-center justify-center gap-2.5 rounded-full bg-gray-900 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-gray-900/20 transition-all hover:bg-gray-800 hover:shadow-xl active:scale-[0.97]"
						>
							<Camera className="h-5 w-5 transition-transform group-hover:-rotate-6" />
							사진 올리고 시작하기
						</Link>
						<Link
							href="/recommend"
							className="group inline-flex items-center justify-center gap-2.5 rounded-full border border-gray-200 bg-white px-8 py-3.5 text-base font-semibold text-gray-700 shadow-sm transition-all hover:border-gray-300 hover:shadow-md active:scale-[0.97]"
						>
							<Sparkles className="h-5 w-5 text-accent-500 transition-transform group-hover:rotate-12" />
							AI 추천 받기
						</Link>
					</div>

					{/* Social Login */}
					<div className="animate-fade-in-delay-3 mt-8 flex flex-col items-center gap-4">
						<div className="flex items-center gap-3">
							<div className="h-px w-12 bg-gray-200" />
							<span className="text-xs font-medium text-gray-400 uppercase tracking-wider">
								간편 로그인
							</span>
							<div className="h-px w-12 bg-gray-200" />
						</div>
						<div className="flex gap-3">
							<button
								onClick={() => {
									window.location.href = authApi.getKakaoLoginUrl();
								}}
								className="inline-flex items-center gap-2 rounded-full bg-[#FEE500] px-5 py-2.5 text-sm font-semibold text-[#191919] shadow-sm transition-all hover:shadow-md hover:brightness-[0.97] active:scale-[0.97]"
							>
								<svg className="h-4.5 w-4.5" viewBox="0 0 24 24" fill="currentColor">
									<path d="M12 3C6.5 3 2 6.6 2 11c0 2.8 1.9 5.3 4.8 6.7-.2.7-.6 2.5-.7 2.9-.1.5.2.5.4.4.3-.1 3.7-2.5 4.3-2.9.4.1.8.1 1.2.1 5.5 0 10-3.6 10-8S17.5 3 12 3z" />
								</svg>
								카카오 로그인
							</button>
							<button
								onClick={() => {
									window.location.href = authApi.getGoogleLoginUrl();
								}}
								className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-5 py-2.5 text-sm font-semibold text-gray-600 shadow-sm transition-all hover:bg-gray-50 hover:shadow-md active:scale-[0.97]"
							>
								<svg className="h-4 w-4" viewBox="0 0 24 24">
									<path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
									<path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
									<path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
									<path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
								</svg>
								Google 로그인
							</button>
						</div>
					</div>

					{/* Feature chips */}
					<div className="animate-fade-in-delay-3 mt-16 flex flex-wrap items-center justify-center gap-3">
						<div className="flex items-center gap-2 rounded-full border border-gray-100 bg-white px-4 py-2.5 shadow-sm">
							<div className="flex h-7 w-7 items-center justify-center rounded-full bg-primary-50">
								<Camera className="h-3.5 w-3.5 text-primary-600" />
							</div>
							<span className="text-sm font-medium text-gray-700">AI 사진 분석</span>
						</div>
						<div className="flex items-center gap-2 rounded-full border border-gray-100 bg-white px-4 py-2.5 shadow-sm">
							<div className="flex h-7 w-7 items-center justify-center rounded-full bg-accent-50">
								<Sparkles className="h-3.5 w-3.5 text-accent-600" />
							</div>
							<span className="text-sm font-medium text-gray-700">GPT-4o 추천</span>
						</div>
						<div className="flex items-center gap-2 rounded-full border border-gray-100 bg-white px-4 py-2.5 shadow-sm">
							<div className="flex h-7 w-7 items-center justify-center rounded-full bg-secondary-50">
								<MapPin className="h-3.5 w-3.5 text-secondary-600" />
							</div>
							<span className="text-sm font-medium text-gray-700">가본 곳 제외</span>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
