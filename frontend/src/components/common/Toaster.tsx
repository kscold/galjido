'use client';

import { Toaster as SonnerToaster } from 'sonner';

/**
 * 전역 Toast 컨테이너
 */
export default function Toaster() {
	return (
		<SonnerToaster
			position="top-right"
			expand={false}
			richColors
			closeButton
			toastOptions={{
				style: {
					background: 'white',
					border: '1px solid #e5e7eb',
					borderRadius: '0.75rem',
					padding: '1rem',
					fontSize: '0.875rem',
				},
				className: 'font-sans',
			}}
		/>
	);
}
