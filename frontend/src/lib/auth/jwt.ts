/**
 * JWT 토큰 디코딩 및 사용자 정보 추출
 */

interface JwtPayload {
	sub: string; // userId
	email: string;
	role: string;
	iat: number;
	exp: number;
}

/**
 * JWT 토큰 디코드 (Base64)
 */
export function decodeJwt(token: string): JwtPayload | null {
	try {
		const parts = token.split('.');
		if (parts.length !== 3) {
			return null;
		}

		// Payload는 두 번째 부분
		const payload = parts[1];
		// Base64 디코딩
		const decoded = atob(payload.replace(/-/g, '+').replace(/_/g, '/'));
		return JSON.parse(decoded);
	} catch (error) {
		console.error('JWT 디코딩 실패:', error);
		return null;
	}
}

/**
 * 현재 로그인한 사용자 ID 가져오기
 */
export function getCurrentUserId(): number | null {
	if (typeof window === 'undefined') {
		return null;
	}

	const token = localStorage.getItem('token');
	if (!token) {
		return null;
	}

	const payload = decodeJwt(token);
	if (!payload || !payload.sub) {
		return null;
	}

	return parseInt(payload.sub);
}

/**
 * 현재 로그인한 사용자 이메일 가져오기
 */
export function getCurrentUserEmail(): string | null {
	if (typeof window === 'undefined') {
		return null;
	}

	const token = localStorage.getItem('token');
	if (!token) {
		return null;
	}

	const payload = decodeJwt(token);
	return payload?.email || null;
}

/**
 * 토큰 유효성 검사 (만료 여부)
 */
export function isTokenValid(): boolean {
	if (typeof window === 'undefined') {
		return false;
	}

	const token = localStorage.getItem('token');
	if (!token) {
		return false;
	}

	const payload = decodeJwt(token);
	if (!payload) {
		return false;
	}

	// exp는 초 단위, Date.now()는 밀리초 단위
	const now = Math.floor(Date.now() / 1000);
	return payload.exp > now;
}

/**
 * 로그인 여부 확인
 */
export function isAuthenticated(): boolean {
	return isTokenValid();
}
