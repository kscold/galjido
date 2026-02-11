'use client';

import { Camera, MapPin, Sparkles } from 'lucide-react';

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
            AI가{' '}
            <span className="font-semibold text-accent-500">안 가봤는데 좋아할 곳</span>을
            추천해줘요
          </p>

          {/* CTA Buttons */}
          <div className="animate-fade-in-delay-3 mt-10 flex flex-col gap-3 sm:flex-row">
            <button className="animate-pulse-glow inline-flex items-center gap-2 rounded-full bg-primary-500 px-8 py-3.5 text-base font-semibold text-white shadow-lg shadow-primary-500/25 transition-all hover:bg-primary-600 hover:shadow-xl hover:shadow-primary-500/30 active:scale-95">
              <Camera className="h-5 w-5" />
              사진 올리고 시작하기
            </button>
            <button className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-8 py-3.5 text-base font-semibold text-gray-700 shadow-sm transition-all hover:border-gray-300 hover:shadow-md active:scale-95">
              <MapPin className="h-5 w-5 text-primary-500" />
              내 지도 보기
            </button>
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
