'use client';

import { Upload, Brain, MapPinCheck } from 'lucide-react';

const steps = [
  {
    step: '01',
    icon: Upload,
    title: '사진 업로드',
    description: '방문했던 곳의 사진을 올려주세요. 한 번에 여러 장도 OK!',
    detail: 'EXIF에서 GPS + 날짜 자동 추출',
  },
  {
    step: '02',
    icon: Brain,
    title: 'AI가 분석',
    description: 'GPT-4o Vision이 음식, 분위기, 가격대를 자동으로 파악해요',
    detail: '취향 프로필 자동 생성',
  },
  {
    step: '03',
    icon: MapPinCheck,
    title: '맞춤 추천',
    description: '"오늘 뭐 먹지?" 물어보면 안 가본 곳 중에서 딱 맞는 곳을 추천!',
    detail: '날씨, 시간, 인원 모두 고려',
  },
];

export default function HowItWorksSection() {
  return (
    <section id="how-it-works" className="py-24">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section header */}
        <div className="text-center">
          <span className="text-sm font-semibold tracking-wider text-accent-500">HOW IT WORKS</span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
            3단계면 충분해요
          </h2>
        </div>

        {/* Steps */}
        <div className="mt-16 grid gap-8 md:grid-cols-3">
          {steps.map((item, index) => (
            <div key={item.step} className="relative text-center">
              {/* Connection line */}
              {index < steps.length - 1 && (
                <div className="absolute top-12 left-1/2 hidden h-px w-full bg-gradient-to-r from-primary-200 to-accent-200 md:block" />
              )}

              {/* Step number circle */}
              <div className="relative mx-auto mb-6 flex h-24 w-24 items-center justify-center">
                <div className="absolute inset-0 rounded-full bg-gradient-to-br from-primary-100 to-accent-50" />
                <div className="relative flex h-16 w-16 items-center justify-center rounded-full bg-white shadow-md">
                  <item.icon className="h-7 w-7 text-primary-500" />
                </div>
              </div>

              {/* Step label */}
              <span className="inline-block rounded-full bg-primary-50 px-3 py-1 text-xs font-bold text-primary-600">
                STEP {item.step}
              </span>

              <h3 className="mt-4 text-xl font-bold text-gray-900">{item.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-gray-500">{item.description}</p>
              <p className="mt-3 text-xs font-medium text-primary-500">{item.detail}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
