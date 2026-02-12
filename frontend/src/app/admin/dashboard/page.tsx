'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { adminApi, type AdminStats } from '@/lib/api/admin';
import { authApi } from '@/lib/api/auth';
import Link from 'next/link';

export default function AdminDashboardPage() {
	const router = useRouter();
	const [stats, setStats] = useState<AdminStats | null>(null);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const token = authApi.getToken();
		if (!token) {
			router.push('/admin/login');
			return;
		}

		fetchStats();
	}, []);

	const fetchStats = async () => {
		try {
			const response = await adminApi.getStats();
			setStats(response.data);
		} catch (err) {
			console.error('통계 조회 실패:', err);
			router.push('/admin/login');
		} finally {
			setLoading(false);
		}
	};

	const handleLogout = () => {
		authApi.logout();
		router.push('/admin/login');
	};

	if (loading) {
		return (
			<div className="min-h-screen bg-slate-50 flex items-center justify-center">
				<div className="text-xl text-slate-600">로딩 중...</div>
			</div>
		);
	}

	return (
		<div className="min-h-screen bg-slate-50">
			{/* Header */}
			<header className="bg-white shadow">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex justify-between items-center">
					<h1 className="text-2xl font-bold text-slate-900">갈지도 어드민</h1>
					<button
						onClick={handleLogout}
						className="px-4 py-2 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors"
					>
						로그아웃
					</button>
				</div>
			</header>

			{/* Main */}
			<main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
				{/* 통계 카드 */}
				<div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
					<div className="bg-white rounded-xl shadow p-6">
						<div className="flex items-center justify-between">
							<div>
								<p className="text-sm text-slate-600 mb-1">전체 사용자</p>
								<p className="text-3xl font-bold text-slate-900">{stats?.totalUsers || 0}</p>
							</div>
							<div className="w-12 h-12 bg-primary/10 rounded-full flex items-center justify-center">
								👥
							</div>
						</div>
					</div>

					<div className="bg-white rounded-xl shadow p-6">
						<div className="flex items-center justify-between">
							<div>
								<p className="text-sm text-slate-600 mb-1">전체 방문 기록</p>
								<p className="text-3xl font-bold text-slate-900">{stats?.totalVisits || 0}</p>
							</div>
							<div className="w-12 h-12 bg-accent/10 rounded-full flex items-center justify-center">
								📍
							</div>
						</div>
					</div>
				</div>

				{/* 메뉴 */}
				<div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
					<Link
						href="/admin/users"
						className="bg-white rounded-xl shadow p-6 hover:shadow-lg transition-shadow"
					>
						<h3 className="text-lg font-semibold text-slate-900 mb-2">👥 사용자 관리</h3>
						<p className="text-sm text-slate-600">전체 사용자 조회 및 관리</p>
					</Link>

					<Link
						href="/admin/visits"
						className="bg-white rounded-xl shadow p-6 hover:shadow-lg transition-shadow"
					>
						<h3 className="text-lg font-semibold text-slate-900 mb-2">📍 방문 기록 관리</h3>
						<p className="text-sm text-slate-600">전체 방문 기록 조회 및 삭제</p>
					</Link>
				</div>

				{/* 최근 사용자 */}
				<div className="bg-white rounded-xl shadow p-6 mb-8">
					<h2 className="text-xl font-bold text-slate-900 mb-4">최근 가입 사용자</h2>
					<div className="overflow-x-auto">
						<table className="min-w-full">
							<thead>
								<tr className="border-b">
									<th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">ID</th>
									<th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">이메일</th>
									<th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">이름</th>
									<th className="px-4 py-3 text-left text-sm font-semibold text-slate-700">가입일</th>
								</tr>
							</thead>
							<tbody>
								{stats?.recentUsers?.map((user) => (
									<tr key={user.id} className="border-b hover:bg-slate-50">
										<td className="px-4 py-3 text-sm text-slate-900">{user.id}</td>
										<td className="px-4 py-3 text-sm text-slate-900">{user.email}</td>
										<td className="px-4 py-3 text-sm text-slate-900">{user.name}</td>
										<td className="px-4 py-3 text-sm text-slate-600">
											{new Date(user.createdAt).toLocaleDateString('ko-KR')}
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>
				</div>
			</main>
		</div>
	);
}
