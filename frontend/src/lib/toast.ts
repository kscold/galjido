import { toast as sonnerToast } from 'sonner';

/**
 * Toast 알림 래퍼
 * Sonner 라이브러리를 래핑하여 일관된 인터페이스 제공
 */

interface ToastOptions {
	description?: string;
	action?: {
		label: string;
		onClick: () => void;
	};
}

export const toast = {
	success: (message: string, options?: ToastOptions) => {
		sonnerToast.success(message, {
			description: options?.description,
			action: options?.action,
		});
	},

	error: (message: string, options?: ToastOptions) => {
		sonnerToast.error(message, {
			description: options?.description,
			action: options?.action,
		});
	},

	warning: (message: string, options?: ToastOptions) => {
		sonnerToast.warning(message, {
			description: options?.description,
			action: options?.action,
		});
	},

	info: (message: string, options?: ToastOptions) => {
		sonnerToast.info(message, {
			description: options?.description,
			action: options?.action,
		});
	},

	loading: (message: string, options?: ToastOptions) => {
		return sonnerToast.loading(message, {
			description: options?.description,
		});
	},

	dismiss: (toastId?: string | number) => {
		sonnerToast.dismiss(toastId);
	},
};
