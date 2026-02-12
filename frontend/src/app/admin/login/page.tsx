'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { adminApi } from '@/lib/api/admin';
import { authApi } from '@/lib/api/auth';

export default function AdminLoginPage() {
	const router = useRouter();
	const [username, setUsername] = useState('');
	const [password, setPassword] = useState('');
	const [error, setError] = useState('');
	const [loading, setLoading] = useState(false);

	const handleSubmit = async (e: React.FormEvent) => {
		e.preventDefault();
		setError('');
		setLoading(true);

		try {
			const response = await adminApi.login({ username, password });
			authApi.saveToken(response.data.token);
			router.push('/admin/dashboard');
		} catch (err: any) {
			setError(err.message || '로그인에 실패했습니다.');
		} finally {
			setLoading(false);
		}
	};

	return (
		<div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 flex items-center justify-center p-4">
			<div className="bg-white rounded-2xl shadow-2xl p-8 w-full max-w-md">
				<div className="text-center mb-8">
					<h1 className="text-3xl font-bold text-slate-900 mb-2">🔐 관리자 로그인</h1>
					<p className="text-slate-600">갈지도 어드민 대시보드</p>
				</div>

				{error && (
					<div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-lg mb-6">
						{error}
					</div>
				)}

				<form onSubmit={handleSubmit} className="space-y-6">
					<div>
						<label className="block text-sm font-medium text-slate-700 mb-2">아이디</label>
						<input
							type="text"
							value={username}
							onChange={(e) => setUsername(e.target.value)}
							className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
							placeholder="관리자 아이디"
							required
						/>
					</div>

					<div>
						<label className="block text-sm font-medium text-slate-700 mb-2">비밀번호</label>
						<input
							type="password"
							value={password}
							onChange={(e) => setPassword(e.target.value)}
							className="w-full px-4 py-3 border border-slate-300 rounded-lg focus:ring-2 focus:ring-primary focus:border-transparent"
							placeholder="비밀번호"
							required
						/>
					</div>

					<button
						type="submit"
						disabled={loading}
						className="w-full bg-slate-900 text-white py-3 rounded-lg font-semibold hover:bg-slate-800 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
					>
						{loading ? '로그인 중...' : '로그인'}
					</button>
				</form>

				<div className="mt-6 text-center text-sm text-slate-500">
					<p>⚠️ 관리자 전용 페이지입니다</p>
				</div>
			</div>
		</div>
	);
}
