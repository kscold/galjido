'use client';

import { MapPin } from 'lucide-react';
import Link from 'next/link';

export default function Header() {
  return (
    <header className="fixed top-0 z-50 w-full border-b border-gray-100 bg-white/80 backdrop-blur-xl">
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-primary-500 shadow-sm">
            <MapPin className="h-5 w-5 text-white" strokeWidth={2.5} />
          </div>
          <span className="text-xl font-bold tracking-tight text-gray-900">
            갈지도
          </span>
        </Link>

        {/* Nav */}
        <nav className="hidden items-center gap-8 md:flex">
          <Link
            href="#features"
            className="text-sm font-medium text-gray-500 transition-colors hover:text-gray-900"
          >
            기능
          </Link>
          <Link
            href="#how-it-works"
            className="text-sm font-medium text-gray-500 transition-colors hover:text-gray-900"
          >
            사용법
          </Link>
        </nav>

        {/* CTA */}
        <div className="flex items-center gap-3">
          <button className="rounded-full px-4 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-100">
            로그인
          </button>
          <button className="rounded-full bg-primary-500 px-5 py-2 text-sm font-semibold text-white shadow-sm transition-all hover:bg-primary-600 hover:shadow-md active:scale-95">
            시작하기
          </button>
        </div>
      </div>
    </header>
  );
}
