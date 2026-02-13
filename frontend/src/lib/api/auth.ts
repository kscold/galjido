/**
 * 소셜 로그인 URL 생성
 */
export const authApi = {
	/**
	 * 카카오 로그인 URL
	 */
	getKakaoLoginUrl(): string {
		const KAKAO_CLIENT_ID = process.env.NEXT_PUBLIC_KAKAO_CLIENT_ID;
		const REDIRECT_URI = process.env.NEXT_PUBLIC_KAKAO_REDIRECT_URI || 'https://galjido.kscold.com/api/oauth2/callback/kakao';
		if (!KAKAO_CLIENT_ID) {
			console.warn('NEXT_PUBLIC_KAKAO_CLIENT_ID가 설정되지 않았습니다.');
			return '#';
		}
		return `https://kauth.kakao.com/oauth/authorize?client_id=${KAKAO_CLIENT_ID}&redirect_uri=${REDIRECT_URI}&response_type=code`;
	},

	/**
	 * 구글 로그인 URL
	 */
	getGoogleLoginUrl(): string {
		const GOOGLE_CLIENT_ID = process.env.NEXT_PUBLIC_GOOGLE_CLIENT_ID;
		const REDIRECT_URI = process.env.NEXT_PUBLIC_GOOGLE_REDIRECT_URI || 'https://galjido.kscold.com/api/oauth2/callback/google';
		if (!GOOGLE_CLIENT_ID) {
			console.warn('NEXT_PUBLIC_GOOGLE_CLIENT_ID가 설정되지 않았습니다.');
			return '#';
		}
		return `https://accounts.google.com/o/oauth2/v2/auth?client_id=${GOOGLE_CLIENT_ID}&redirect_uri=${REDIRECT_URI}&response_type=code&scope=openid email profile`;
	},

	/**
	 * 로컬 스토리지에 토큰 저장
	 */
	saveToken(token: string) {
		if (typeof window !== 'undefined') {
			localStorage.setItem('token', token);
		}
	},

	/**
	 * 로컬 스토리지에서 토큰 가져오기
	 */
	getToken(): string | null {
		if (typeof window !== 'undefined') {
			return localStorage.getItem('token');
		}
		return null;
	},

	/**
	 * 로그아웃 (토큰 삭제)
	 */
	logout() {
		if (typeof window !== 'undefined') {
			localStorage.removeItem('token');
		}
	},
};
