'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { ArrowLeft, CheckCircle2, Loader2, Sparkles } from 'lucide-react';
import PhotoUploader from '@/features/upload/components/PhotoUploader';
import AnalysisResultCard from '@/features/upload/components/AnalysisResultCard';
import LoginPromptBanner from '@/features/upload/components/LoginPromptBanner';
import LoadingSteps from '@/components/common/LoadingSteps';
import { guestApi } from '@/lib/api/guest';
import { authApi } from '@/lib/api/auth';
import { guestStorage } from '@/lib/guestStorage';
import { toast } from '@/lib/toast';
import type { PhotoAnalysisResult } from '@/types/guest';

type Step = 'select' | 'analyzing' | 'results';

export default function UploadPage() {
	const router = useRouter();
	const [step, setStep] = useState<Step>('select');
	const [results, setResults] = useState<PhotoAnalysisResult[]>([]);
	const [failedPhotos, setFailedPhotos] = useState<Array<{ photoUrl: string; reason: string }>>([]);
	const [saving, setSaving] = useState(false);
	const [saved, setSaved] = useState(false);

	const handleUpload = async (files: File[]) => {
		setStep('analyzing');

		try {
			// Convert files to data URLs for API
			const photoInputs = await Promise.all(
				files.map(async (file) => {
					const dataUrl = await fileToDataUrl(file);
					const exifData = await extractExifFromFile(file);
					return {
						photoUrl: dataUrl,
						latitude: exifData?.latitude,
						longitude: exifData?.longitude,
						visitedDate: exifData?.dateTaken?.toISOString(),
					};
				})
			);

			const response = await guestApi.analyzePhotos(photoInputs);
			setResults(response.data.results);
			setFailedPhotos(response.data.failed);
			guestStorage.save(response.data.results);
			setStep('results');
		} catch (error) {
			console.error('Analysis error:', error);
			setStep('select');
			toast.error('사진 분석에 실패했습니다', {
				description: '다시 시도해주세요',
			});
		}
	};

	const handleSave = async () => {
		setSaving(true);
		try {
			await guestApi.saveResults(results);
			guestStorage.clear();
			setSaved(true);
		} catch (error) {
			console.error('Save error:', error);
			toast.error('저장에 실패했습니다', {
				description: '잠시 후 다시 시도해주세요',
			});
		} finally {
			setSaving(false);
		}
	};

	const handleReset = () => {
		setStep('select');
		setResults([]);
		setFailedPhotos([]);
		setSaved(false);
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

			<main className="mx-auto max-w-6xl px-6 py-12">
				{/* Title */}
				<div className="mb-10 text-center">
					<h1 className="text-4xl font-extrabold tracking-tight text-gray-900">
						사진으로 맛집 분석하기
					</h1>
					<p className="mt-3 text-lg text-gray-500">
						{step === 'select' && '맛집 사진만 올리면, AI가 자동으로 분석해드려요'}
						{step === 'analyzing' && 'AI가 사진을 분석하고 있어요'}
						{step === 'results' && `${results.length}개의 사진 분석이 완료되었어요`}
					</p>
					{!authApi.getToken() && step === 'select' && (
						<p className="mt-2 text-sm text-primary-600 font-medium">
							로그인 없이도 바로 분석할 수 있어요
						</p>
					)}
				</div>

				{/* Step: Select */}
				{step === 'select' && <PhotoUploader onUpload={handleUpload} />}

				{/* Step: Analyzing */}
				{step === 'analyzing' && (
					<div className="mx-auto max-w-md">
						<div className="rounded-2xl border border-gray-200 bg-white p-8">
							<div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-primary-50">
								<Loader2 className="h-8 w-8 animate-spin text-primary-500" />
							</div>
							<h2 className="mb-6 text-center text-xl font-bold text-gray-900">
								AI가 분석 중이에요
							</h2>

							<LoadingSteps
								steps={[
									{ label: 'EXIF 데이터 추출 중...', duration: 1500 },
									{ label: 'AI가 음식 종류 파악 중...', duration: 2000 },
									{ label: '분위기와 인테리어 분석 중...', duration: 2000 },
									{ label: '가격대 추정 중...', duration: 1500 },
									{ label: '장소 정보 매칭 중...', duration: 2000 },
								]}
							/>
						</div>
					</div>
				)}

				{/* Step: Results */}
				{step === 'results' && (
					<div className="space-y-8">
						{/* Saved success */}
						{saved ? (
							<div className="mx-auto max-w-2xl">
								<div className="rounded-2xl border border-green-200 bg-gradient-to-br from-green-50 to-emerald-50 p-8 text-center">
									<div className="mx-auto mb-4 flex h-16 w-16 items-center justify-center rounded-full bg-green-100">
										<CheckCircle2 className="h-8 w-8 text-green-600" />
									</div>
									<h2 className="mb-2 text-2xl font-bold text-gray-900">저장 완료!</h2>
									<p className="mb-6 text-gray-600">
										{results.length}개의 방문 기록이 내 맛집 지도에 추가되었습니다
									</p>
									<div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
										<button
											onClick={() => router.push('/map')}
											className="inline-flex items-center justify-center gap-2 rounded-full bg-primary-500 px-6 py-3 font-semibold text-white shadow-lg transition-all hover:bg-primary-600"
										>
											내 맛집 지도 보기
										</button>
										<button
											onClick={() => router.push('/recommend')}
											className="inline-flex items-center justify-center gap-2 rounded-full border border-gray-300 bg-white px-6 py-3 font-semibold text-gray-700 transition-all hover:bg-gray-50"
										>
											<Sparkles className="h-4 w-4" />
											AI 추천 받기
										</button>
									</div>
								</div>
							</div>
						) : (
							<>
								{/* Login prompt / Save banner */}
								<LoginPromptBanner
									resultCount={results.length}
									onSave={handleSave}
									saving={saving}
								/>

								{/* Failed photos */}
								{failedPhotos.length > 0 && (
									<div className="rounded-lg bg-yellow-50 border border-yellow-200 p-4 text-sm text-yellow-800">
										<p className="font-semibold">
											{failedPhotos.length}장은 분석하지 못했습니다
										</p>
										<ul className="mt-2 space-y-1">
											{failedPhotos.map((fail, i) => (
												<li key={i}>• {fail.reason}</li>
											))}
										</ul>
									</div>
								)}

								{/* Result cards */}
								<div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
									{results.map((result, index) => (
										<AnalysisResultCard key={index} result={result} index={index} />
									))}
								</div>

								{/* Actions */}
								<div className="flex justify-center">
									<button
										onClick={handleReset}
										className="inline-flex items-center gap-2 rounded-full border border-gray-300 bg-white px-6 py-3 font-semibold text-gray-700 transition-all hover:bg-gray-50"
									>
										다른 사진 분석하기
									</button>
								</div>
							</>
						)}
					</div>
				)}
			</main>
		</div>
	);
}

async function fileToDataUrl(file: File): Promise<string> {
	return new Promise((resolve, reject) => {
		const reader = new FileReader();
		reader.onload = () => resolve(reader.result as string);
		reader.onerror = reject;
		reader.readAsDataURL(file);
	});
}

async function extractExifFromFile(
	file: File
): Promise<{ latitude?: number; longitude?: number; dateTaken?: Date } | null> {
	try {
		const exifr = (await import('exifr')).default;
		const data = await exifr.parse(file, {
			gps: true,
			pick: ['latitude', 'longitude', 'DateTimeOriginal'],
		});
		return {
			latitude: data?.latitude,
			longitude: data?.longitude,
			dateTaken: data?.DateTimeOriginal,
		};
	} catch {
		return null;
	}
}
