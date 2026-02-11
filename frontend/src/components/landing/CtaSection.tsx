'use client';

import { ArrowRight } from 'lucide-react';

export default function CtaSection() {
  return (
    <section className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary-500 via-primary-600 to-primary-700 px-8 py-16 text-center shadow-2xl shadow-primary-500/20 md:px-16">
          {/* Decorative circles */}
          <div className="absolute -top-12 -right-12 h-48 w-48 rounded-full bg-white/10" />
          <div className="absolute -bottom-8 -left-8 h-32 w-32 rounded-full bg-white/5" />
          <div className="absolute top-1/2 left-1/4 h-20 w-20 rounded-full bg-accent-400/20" />

          <div className="relative">
            <h2 className="text-3xl font-extrabold text-white md:text-4xl">
              오늘부터 시작해볼까요?
            </h2>
            <p className="mt-4 text-lg text-primary-100">
              사진만 올리면 나만의 맛집 지도가 만들어져요
            </p>

            <div className="mt-8 flex flex-col items-center gap-4 sm:flex-row sm:justify-center">
              <button className="inline-flex items-center gap-2 rounded-full bg-white px-8 py-3.5 text-base font-bold text-primary-600 shadow-lg transition-all hover:bg-gray-50 hover:shadow-xl active:scale-95">
                무료로 시작하기
                <ArrowRight className="h-4 w-4" />
              </button>
              <span className="text-sm text-primary-200">카카오 로그인으로 3초 만에</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
