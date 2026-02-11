'use client';

import { Camera, Filter, Map, Sparkles, Users, Share2 } from 'lucide-react';

const features = [
  {
    icon: Camera,
    title: '사진만 올리면 끝',
    description: 'EXIF 좌표 + AI 분석으로 음식 종류, 분위기, 가격대까지 자동 파악',
    color: 'primary' as const,
  },
  {
    icon: Filter,
    title: '가본 곳 자동 제외',
    description: '이미 방문한 곳은 빼고, 진짜 새로운 곳만 추천받으세요',
    color: 'accent' as const,
  },
  {
    icon: Sparkles,
    title: 'AI 맞춤 추천',
    description: '누구랑, 어디서, 분위기, 예산을 고려한 나만의 코스 추천',
    color: 'primary' as const,
  },
  {
    icon: Map,
    title: '나만의 맛집 지도',
    description: '방문한 곳을 지도 위에 마킹하고 카테고리별로 필터링',
    color: 'accent' as const,
  },
  {
    icon: Users,
    title: '그룹 추천',
    description: '모두가 안 가본 곳 + 취향 교집합으로 완벽한 선택',
    color: 'primary' as const,
  },
  {
    icon: Share2,
    title: '공유 카드',
    description: '나의 맛집 지도를 예쁜 카드로 만들어서 SNS에 공유',
    color: 'accent' as const,
  },
];

const colorMap = {
  primary: {
    bg: 'bg-primary-50',
    icon: 'text-primary-500',
    dot: 'bg-primary-400',
  },
  accent: {
    bg: 'bg-accent-50',
    icon: 'text-accent-500',
    dot: 'bg-accent-400',
  },
};

export default function FeaturesSection() {
  return (
    <section id="features" className="bg-white py-24">
      <div className="mx-auto max-w-6xl px-6">
        {/* Section header */}
        <div className="text-center">
          <span className="text-sm font-semibold tracking-wider text-primary-500">FEATURES</span>
          <h2 className="mt-3 text-3xl font-bold tracking-tight text-gray-900 md:text-4xl">
            왜 갈지도일까요?
          </h2>
          <p className="mt-4 text-base text-gray-500">
            기존 맛집 앱이 해주지 않는 것들을 해드려요
          </p>
        </div>

        {/* Feature grid */}
        <div className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => {
            const colors = colorMap[feature.color];
            return (
              <div
                key={feature.title}
                className="group relative rounded-2xl border border-gray-100 bg-white p-7 shadow-sm transition-all hover:-translate-y-1 hover:shadow-lg"
              >
                <div
                  className={`inline-flex h-12 w-12 items-center justify-center rounded-xl ${colors.bg}`}
                >
                  <feature.icon className={`h-6 w-6 ${colors.icon}`} />
                </div>
                <h3 className="mt-5 text-lg font-bold text-gray-900">{feature.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-500">{feature.description}</p>

                {/* Hover accent dot */}
                <div
                  className={`absolute top-4 right-4 h-2 w-2 rounded-full ${colors.dot} opacity-0 transition-opacity group-hover:opacity-100`}
                />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
