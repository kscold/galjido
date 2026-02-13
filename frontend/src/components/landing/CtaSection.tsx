'use client';

import Link from 'next/link';
import { ArrowRight, Camera } from 'lucide-react';

export default function CtaSection() {
	return (
		<section className="py-24">
			<div className="mx-auto max-w-6xl px-6">
				<div className="relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 px-8 py-20 text-center shadow-2xl md:px-16">
					{/* Decorative elements */}
					<div className="absolute -top-20 -right-20 h-64 w-64 rounded-full bg-primary-500/10 blur-3xl" />
					<div className="absolute -bottom-16 -left-16 h-48 w-48 rounded-full bg-accent-500/10 blur-3xl" />
					<div className="absolute top-1/3 right-1/4 h-2 w-2 rounded-full bg-primary-400/60" />
					<div className="absolute top-1/2 left-1/6 h-1.5 w-1.5 rounded-full bg-accent-400/40" />
					<div className="absolute bottom-1/4 right-1/3 h-1 w-1 rounded-full bg-white/20" />

					{/* Grid pattern overlay */}
					<div
						className="absolute inset-0 opacity-[0.03]"
						style={{
							backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
							backgroundSize: '32px 32px',
						}}
					/>

					<div className="relative">
						<p className="mb-4 text-sm font-medium tracking-wider text-primary-400 uppercase">
							지금 바로 시작하세요
						</p>
						<h2 className="text-3xl font-extrabold text-white md:text-5xl leading-tight">
							오늘부터
							<br className="md:hidden" />{' '}
							시작해볼까요?
						</h2>
						<p className="mx-auto mt-5 max-w-md text-lg text-gray-400">
							로그인 없이도 사진 분석이 가능해요.
							<br />
							지금 바로 맛집 사진을 올려보세요.
						</p>

						<div className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
							<Link
								href="/upload"
								className="group inline-flex items-center gap-2.5 rounded-full bg-white px-8 py-4 text-base font-bold text-gray-900 shadow-lg transition-all hover:shadow-xl hover:shadow-white/10 active:scale-[0.97]"
							>
								<Camera className="h-5 w-5 text-primary-600 transition-transform group-hover:-rotate-6" />
								무료로 시작하기
								<ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
							</Link>
						</div>
					</div>
				</div>
			</div>
		</section>
	);
}
