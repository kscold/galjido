import type { Metadata } from 'next';
import { Geist_Mono } from 'next/font/google';
import localFont from 'next/font/local';
import Toaster from '@/components/common/Toaster';
import './globals.css';

const pretendard = localFont({
	src: [
		{
			path: '../../node_modules/pretendard/dist/web/static/woff2/Pretendard-Regular.woff2',
			weight: '400',
			style: 'normal',
		},
		{
			path: '../../node_modules/pretendard/dist/web/static/woff2/Pretendard-Medium.woff2',
			weight: '500',
			style: 'normal',
		},
		{
			path: '../../node_modules/pretendard/dist/web/static/woff2/Pretendard-SemiBold.woff2',
			weight: '600',
			style: 'normal',
		},
		{
			path: '../../node_modules/pretendard/dist/web/static/woff2/Pretendard-Bold.woff2',
			weight: '700',
			style: 'normal',
		},
		{
			path: '../../node_modules/pretendard/dist/web/static/woff2/Pretendard-ExtraBold.woff2',
			weight: '800',
			style: 'normal',
		},
	],
	variable: '--font-pretendard',
	display: 'swap',
	fallback: ['-apple-system', 'BlinkMacSystemFont', 'Segoe UI', 'sans-serif'],
});

const geistMono = Geist_Mono({
	variable: '--font-geist-mono',
	subsets: ['latin'],
});

export const metadata: Metadata = {
	title: '갈지도 | 사진만 올리면 나만의 맛집 지도',
	description:
		'사진만 올리면 방문 기록이 자동으로 쌓이고, AI가 안 가봤는데 좋아할 곳을 추천해주는 서비스',
	keywords: ['맛집', '지도', 'AI', '추천', '방문기록', '갈지도'],
	authors: [{ name: '갈지도 팀' }],
	creator: '갈지도',
	publisher: '갈지도',
	metadataBase: new URL('https://galjido.kscold.com'),
	openGraph: {
		type: 'website',
		locale: 'ko_KR',
		url: 'https://galjido.kscold.com',
		title: '갈지도 | 사진만 올리면 나만의 맛집 지도',
		description: '사진만 올리면 방문 기록이 자동으로 쌓이고, AI가 안 가봤는데 좋아할 곳을 추천해주는 서비스',
		siteName: '갈지도',
		images: [
			{
				url: '/og-image.png',
				width: 1200,
				height: 630,
				alt: '갈지도 - AI 맛집 추천 서비스',
			},
		],
	},
	twitter: {
		card: 'summary_large_image',
		title: '갈지도 | 사진만 올리면 나만의 맛집 지도',
		description: '사진만 올리면 방문 기록이 자동으로 쌓이고, AI가 안 가봤는데 좋아할 곳을 추천해주는 서비스',
		images: ['/og-image.png'],
	},
	viewport: {
		width: 'device-width',
		initialScale: 1,
		maximumScale: 1,
	},
	robots: {
		index: true,
		follow: true,
		googleBot: {
			index: true,
			follow: true,
			'max-video-preview': -1,
			'max-image-preview': 'large',
			'max-snippet': -1,
		},
	},
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
	return (
		<html lang="ko">
			<head>
				<script
					type="text/javascript"
					src={`//dapi.kakao.com/v2/maps/sdk.js?appkey=${process.env.NEXT_PUBLIC_KAKAO_JS_KEY}&autoload=false`}
				/>
			</head>
			<body className={`${pretendard.variable} ${geistMono.variable} font-sans antialiased`}>
				{children}
				<Toaster />
			</body>
		</html>
	);
}
