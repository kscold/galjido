'use client';

import { LogIn, Save } from 'lucide-react';
import Link from 'next/link';
import { authApi } from '@/lib/api/auth';

interface LoginPromptBannerProps {
	resultCount: number;
	onSave?: () => void;
	saving?: boolean;
}

export default function LoginPromptBanner({ resultCount, onSave, saving }: LoginPromptBannerProps) {
	const isLoggedIn = authApi.getToken() !== null;

	if (isLoggedIn && onSave) {
		return (
			<div className="rounded-2xl border border-primary-200 bg-gradient-to-r from-primary-50 to-secondary-50 p-6">
				<div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
					<div>
						<h3 className="text-lg font-bold text-gray-900">
							{resultCount}개의 분석 결과를 저장할 수 있어요
						</h3>
						<p className="mt-1 text-sm text-gray-600">
							내 맛집 지도에 추가하면 AI 맞춤 추천을 받을 수 있어요
						</p>
					</div>
					<button
						onClick={onSave}
						disabled={saving}
						className="inline-flex shrink-0 items-center gap-2 rounded-full bg-primary-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-primary-500/25 transition-all hover:bg-primary-600 disabled:opacity-50"
					>
						<Save className="h-4 w-4" />
						{saving ? '저장 중...' : '내 기록에 저장'}
					</button>
				</div>
			</div>
		);
	}

	return (
		<div className="rounded-2xl border border-amber-200 bg-gradient-to-r from-amber-50 to-orange-50 p-6">
			<div className="flex flex-col items-center gap-4 sm:flex-row sm:justify-between">
				<div>
					<h3 className="text-lg font-bold text-gray-900">
						로그인하면 분석 결과를 저장할 수 있어요
					</h3>
					<p className="mt-1 text-sm text-gray-600">
						{resultCount}개의 분석 결과를 내 맛집 지도에 추가하고, AI 맞춤 추천도 받아보세요
					</p>
				</div>
				<Link
					href="/"
					className="inline-flex shrink-0 items-center gap-2 rounded-full bg-gray-900 px-6 py-3 text-sm font-semibold text-white shadow-lg transition-all hover:bg-gray-800"
				>
					<LogIn className="h-4 w-4" />
					로그인하러 가기
				</Link>
			</div>
		</div>
	);
}
