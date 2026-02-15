'use client';

import { useCallback, useState } from 'react';
import exifr from 'exifr';
import { AlertCircle, Calendar, Camera, MapPin, Upload, X } from 'lucide-react';
import { useDropzone } from 'react-dropzone';
import { toast } from '@/lib/toast';

interface PhotoFile {
	file: File;
	preview: string;
	exif?: {
		latitude?: number;
		longitude?: number;
		dateTaken?: Date;
		hasGPS: boolean;
	};
}

interface PhotoUploaderProps {
	onUpload: (files: File[]) => Promise<void>;
}

export default function PhotoUploader({ onUpload }: PhotoUploaderProps) {
	const [photos, setPhotos] = useState<PhotoFile[]>([]);
	const [uploading, setUploading] = useState(false);
	const [uploadProgress, setUploadProgress] = useState(0);

	const extractExif = async (file: File): Promise<PhotoFile['exif']> => {
		try {
			const exifData = await exifr.parse(file, {
				gps: true,
				pick: ['latitude', 'longitude', 'DateTimeOriginal'],
			});

			return {
				latitude: exifData?.latitude,
				longitude: exifData?.longitude,
				dateTaken: exifData?.DateTimeOriginal,
				hasGPS: !!(exifData?.latitude && exifData?.longitude),
			};
		} catch (error) {
			console.error('EXIF 추출 실패:', error);
			return { hasGPS: false };
		}
	};

	const onDrop = useCallback(async (acceptedFiles: File[]) => {
		const newPhotos = await Promise.all(
			acceptedFiles.map(async (file) => ({
				file,
				preview: URL.createObjectURL(file),
				exif: await extractExif(file),
			}))
		);

		setPhotos((prev) => [...prev, ...newPhotos]);
	}, []);

	const { getRootProps, getInputProps, isDragActive } = useDropzone({
		onDrop,
		accept: {
			'image/*': ['.jpeg', '.jpg', '.png', '.heic'],
		},
		multiple: true,
	});

	const removePhoto = (index: number) => {
		setPhotos((prev) => {
			const newPhotos = [...prev];
			URL.revokeObjectURL(newPhotos[index].preview);
			newPhotos.splice(index, 1);
			return newPhotos;
		});
	};

	const handleUpload = async () => {
		if (photos.length === 0) return;

		setUploading(true);
		setUploadProgress(0);

		try {
			// Simulate progress (replace with actual upload progress)
			const interval = setInterval(() => {
				setUploadProgress((prev) => Math.min(prev + 10, 90));
			}, 200);

			await onUpload(photos.map((p) => p.file));

			clearInterval(interval);
			setUploadProgress(100);

			// Success - clear photos after a delay
			setTimeout(() => {
				photos.forEach((photo) => URL.revokeObjectURL(photo.preview));
				setPhotos([]);
				setUploadProgress(0);
			}, 1500);
		} catch (error) {
			console.error('Upload failed:', error);
			toast.error('업로드에 실패했습니다', {
				description: '다시 시도해주세요',
			});
		} finally {
			setUploading(false);
		}
	};

	const gpsCount = photos.filter((p) => p.exif?.hasGPS).length;

	return (
		<div className="mx-auto max-w-4xl">
			{/* Dropzone */}
			<div
				{...getRootProps()}
				className={`
          relative overflow-hidden rounded-2xl border-2 border-dashed p-12 text-center transition-all cursor-pointer
          ${
						isDragActive
							? 'border-primary-500 bg-primary-50'
							: 'border-gray-300 bg-white hover:border-primary-400 hover:bg-gray-50'
					}
        `}
			>
				<input {...getInputProps()} />
				<div className="flex flex-col items-center gap-4">
					<div className={`rounded-full p-4 ${isDragActive ? 'bg-primary-100' : 'bg-gray-100'}`}>
						<Upload
							className={`h-10 w-10 ${isDragActive ? 'text-primary-500' : 'text-gray-400'}`}
						/>
					</div>
					<div>
						<p className="text-lg font-semibold text-gray-800">
							{isDragActive ? '여기에 사진을 놓으세요' : '사진을 드래그하거나 클릭하여 선택'}
						</p>
						<p className="mt-2 text-sm text-gray-500">
							JPEG, PNG, HEIC 형식 지원 • GPS 정보가 있으면 자동으로 장소 인식
						</p>
					</div>
				</div>
			</div>

			{/* Preview Grid */}
			{photos.length > 0 && (
				<div className="mt-8">
					<div className="mb-4 flex items-center justify-between">
						<div>
							<h3 className="text-lg font-semibold text-gray-800">선택된 사진 {photos.length}장</h3>
							<p className="text-sm text-gray-500">
								GPS 정보 있음: {gpsCount}장 • 없음: {photos.length - gpsCount}장
							</p>
						</div>
						<button
							onClick={handleUpload}
							disabled={uploading}
							className="inline-flex items-center gap-2 rounded-full bg-primary-500 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-primary-500/25 transition-all hover:bg-primary-600 disabled:opacity-50 disabled:cursor-not-allowed"
						>
							<Camera className="h-4 w-4" />
							{uploading ? '업로드 중...' : '업로드 시작'}
						</button>
					</div>

					<div className="grid grid-cols-2 gap-4 sm:grid-cols-3 md:grid-cols-4">
						{photos.map((photo, index) => (
							<div
								key={index}
								className="group relative aspect-square overflow-hidden rounded-xl border border-gray-200 bg-gray-100"
							>
								<img
									src={photo.preview}
									alt={`Preview ${index + 1}`}
									className="h-full w-full object-cover"
								/>

								{/* Remove button */}
								<button
									onClick={() => removePhoto(index)}
									className="absolute right-2 top-2 rounded-full bg-black/60 p-1.5 text-white opacity-0 transition-opacity group-hover:opacity-100"
								>
									<X className="h-4 w-4" />
								</button>

								{/* EXIF badges */}
								<div className="absolute bottom-2 left-2 right-2 flex flex-wrap gap-1">
									{photo.exif?.hasGPS ? (
										<span className="inline-flex items-center gap-1 rounded-full bg-primary-500/90 px-2 py-0.5 text-xs font-medium text-white backdrop-blur">
											<MapPin className="h-3 w-3" />
											GPS
										</span>
									) : (
										<span className="inline-flex items-center gap-1 rounded-full bg-gray-800/70 px-2 py-0.5 text-xs font-medium text-white backdrop-blur">
											<AlertCircle className="h-3 w-3" />
											GPS 없음
										</span>
									)}
									{photo.exif?.dateTaken && (
										<span className="inline-flex items-center gap-1 rounded-full bg-gray-800/70 px-2 py-0.5 text-xs font-medium text-white backdrop-blur">
											<Calendar className="h-3 w-3" />
											{new Date(photo.exif.dateTaken).toLocaleDateString('ko-KR', {
												month: 'short',
												day: 'numeric',
											})}
										</span>
									)}
								</div>
							</div>
						))}
					</div>

					{/* Upload Progress */}
					{uploading && (
						<div className="mt-4 rounded-xl border border-gray-200 bg-white p-4">
							<div className="mb-2 flex items-center justify-between text-sm">
								<span className="font-medium text-gray-700">업로드 중...</span>
								<span className="text-gray-500">{uploadProgress}%</span>
							</div>
							<div className="h-2 overflow-hidden rounded-full bg-gray-100">
								<div
									className="h-full bg-primary-500 transition-all duration-300"
									style={{ width: `${uploadProgress}%` }}
								/>
							</div>
						</div>
					)}
				</div>
			)}

			{/* Info */}
			{photos.length === 0 && (
				<div className="mt-8 rounded-xl border border-gray-200 bg-gradient-to-br from-primary-50 to-secondary-50 p-6">
					<h4 className="mb-2 font-semibold text-gray-800">💡 이렇게 사용하세요</h4>
					<ul className="space-y-1 text-sm text-gray-600">
						<li>• 방문했던 맛집 사진을 여러 장 선택하세요</li>
						<li>• GPS 정보가 있으면 자동으로 장소를 인식하고 지도에 표시됩니다</li>
						<li>• AI가 사진을 분석해 음식 종류, 분위기, 가격대를 파악합니다</li>
						<li>• 방문 기록이 쌓이면 AI 맞춤 추천을 받을 수 있어요</li>
					</ul>
				</div>
			)}
		</div>
	);
}
