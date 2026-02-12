'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, CheckCircle2 } from 'lucide-react';
import PhotoUploader from '@/features/upload/components/PhotoUploader';
import { visitsApi } from '@/lib/api';
import type { VisitUploadResponse } from '@/types';

export default function UploadPage() {
	const router = useRouter();
	const [uploadResult, setUploadResult] = useState<VisitUploadResponse | null>(null);

	const handleUpload = async (files: File[]) => {
		try {
			const response = await visitsApi.uploadPhotos(files);
			setUploadResult(response.data);
		} catch (error) {
			console.error('Upload error:', error);
			throw error;
		}
	};

	return (
		<div className="min-h-screen bg-gradient-to-br from-gray-50 to-primary-50/20">
			{/* Header */}
			<header className="border-b border-gray-200 bg-white/80 backdrop-blur">
				<div className="mx-auto max-w-6xl px-6 py-4">
					<button
						onClick={() => router.back()}
						className="inline-flex items-center gap-2 text-sm font-medium text-gray-600 transition-colors hover:text-gray-900"
					>
						<ArrowLeft className="h-4 w-4" />
						뒤로 가기
					</button>
				</div>
			</header>

			{/* Main Content */}
			<main className="mx-auto max-w-6xl px-6 py-12">
				{/* Title */}
				<div className="mb-10 text-center">
					<h1 className="text-4xl font-extrabold tracking-tight text-gray-900">
						사진으로 방문 기록 만들기
					</h1>
					<p className="mt-3 text-lg text-gray-500">
						갔던 맛집 사진만 올리면, AI가 자동으로 분석해드려요
					</p>
				</div>

				{/* Uploader */}
				{!uploadResult && <PhotoUploader onUpload={handleUpload} />}

				{/* Success Result */}
				{uploadResult && (
					<div className="animate-fade-in mx-auto max-w-2xl">
						<div className="rounded-2xl border border-green-200 bg-gradient-to-br from-green-50 to-emerald-50 p-8 text-center">
							<div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
								<CheckCircle2 className="h-8 w-8 text-green-600" />
							</div>
							<h2 className="mb-2 text-2xl font-bold text-gray-900">업로드 완료!</h2>
							<p className="mb-6 text-gray-600">
								{uploadResult.visits.length}개의 방문 기록이 생성되었습니다
							</p>

							{uploadResult.failed.length > 0 && (
								<div className="mb-6 rounded-lg bg-yellow-50 p-4 text-sm text-yellow-800">
									<p className="font-semibold">
										{uploadResult.failed.length}장은 처리하지 못했습니다
									</p>
									<ul className="mt-2 space-y-1 text-left">
										{uploadResult.failed.map((fail, index) => (
											<li key={index}>
												• {fail.fileName}: {fail.reason}
											</li>
										))}
									</ul>
								</div>
							)}

							<div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
								<button
									onClick={() => router.push('/map')}
									className="inline-flex items-center justify-center gap-2 rounded-full bg-primary-500 px-6 py-3 font-semibold text-white shadow-lg transition-all hover:bg-primary-600"
								>
									내 맛집 지도 보기
								</button>
								<button
									onClick={() => setUploadResult(null)}
									className="inline-flex items-center justify-center gap-2 rounded-full border border-gray-300 bg-white px-6 py-3 font-semibold text-gray-700 transition-all hover:bg-gray-50"
								>
									더 업로드하기
								</button>
							</div>
						</div>
					</div>
				)}
			</main>
		</div>
	);
}
