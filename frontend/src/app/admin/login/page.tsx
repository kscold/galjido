'use client';

import { useState } from 'react';
import { useRouter } from 'next/navigation';
import { Lock, User } from 'lucide-react';
import { adminApi } from '@/lib/api/admin';
import { authApi } from '@/lib/api/auth';
import GaljidoLogo from '@/components/common/GaljidoLogo';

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
		<div className="flex min-h-screen items-center justify-center bg-gray-50 p-4">
			<div className="w-full max-w-sm">
				{/* Logo */}
				<div className="mb-8 flex flex-col items-center gap-3">
					<GaljidoLogo size={48} />
					<div className="text-center">
						<h1 className="text-2xl font-extrabold text-gray-900">관리자 로그인</h1>
						<p className="mt-1 text-sm text-gray-500">갈지도 어드민 대시보드</p>
					</div>
				</div>

				{/* Card */}
				<div className="rounded-2xl border border-gray-200 bg-white p-8 shadow-sm">
					{error && (
						<div className="mb-6 rounded-xl bg-red-50 border border-red-100 px-4 py-3 text-sm text-red-600">
							{error}
						</div>
					)}

					<form onSubmit={handleSubmit} className="space-y-5">
						<div>
							<label className="mb-1.5 block text-sm font-medium text-gray-700">
								아이디
							</label>
							<div className="relative">
								<User className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
								<input
									type="text"
									value={username}
									onChange={(e) => setUsername(e.target.value)}
									className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-10 pr-4 text-sm transition-colors focus:border-primary-500 focus:bg-white focus:ring-2 focus:ring-primary-500/20 focus:outline-none"
									placeholder="관리자 아이디"
									required
								/>
							</div>
						</div>

						<div>
							<label className="mb-1.5 block text-sm font-medium text-gray-700">
								비밀번호
							</label>
							<div className="relative">
								<Lock className="absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-gray-400" />
								<input
									type="password"
									value={password}
									onChange={(e) => setPassword(e.target.value)}
									className="w-full rounded-xl border border-gray-200 bg-gray-50 py-3 pl-10 pr-4 text-sm transition-colors focus:border-primary-500 focus:bg-white focus:ring-2 focus:ring-primary-500/20 focus:outline-none"
									placeholder="비밀번호"
									required
								/>
							</div>
						</div>

						<button
							type="submit"
							disabled={loading}
							className="w-full rounded-xl bg-gray-900 py-3 text-sm font-semibold text-white transition-all hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed active:scale-[0.98]"
						>
							{loading ? '로그인 중...' : '로그인'}
						</button>
					</form>
				</div>

				<p className="mt-6 text-center text-xs text-gray-400">
					관리자 전용 페이지입니다
				</p>
			</div>
		</div>
	);
}
