'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { adminApi, type AdminStats } from '@/lib/api/admin';
import { authApi } from '@/lib/api/auth';
import Link from 'next/link';
import { LogOut, MapPin, Users } from 'lucide-react';
import GaljidoLogo from '@/components/common/GaljidoLogo';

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
			<div className="flex min-h-screen items-center justify-center bg-gray-50">
				<div className="h-8 w-8 animate-spin rounded-full border-2 border-gray-200 border-t-primary-500" />
			</div>
		);
	}

	return (
		<div className="min-h-screen bg-gray-50">
			{/* Header */}
			<header className="border-b border-gray-200 bg-white">
				<div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
					<div className="flex items-center gap-3">
						<GaljidoLogo size={28} />
						<div>
							<h1 className="text-lg font-extrabold text-gray-900">갈지도 어드민</h1>
						</div>
					</div>
					<button
						onClick={handleLogout}
						className="inline-flex items-center gap-2 rounded-lg border border-gray-200 px-3.5 py-2 text-sm font-medium text-gray-600 transition-colors hover:bg-gray-50 hover:text-gray-900"
					>
						<LogOut className="h-4 w-4" />
						로그아웃
					</button>
				</div>
			</header>

			{/* Main */}
			<main className="mx-auto max-w-6xl px-6 py-8">
				{/* Stats */}
				<div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-2">
					<div className="rounded-2xl border border-gray-200 bg-white p-6">
						<div className="flex items-center justify-between">
							<div>
								<p className="text-sm font-medium text-gray-500">전체 사용자</p>
								<p className="mt-1 text-3xl font-bold text-gray-900">
									{stats?.totalUsers || 0}
								</p>
							</div>
							<div className="flex h-12 w-12 items-center justify-center rounded-xl bg-primary-50">
								<Users className="h-6 w-6 text-primary-600" />
							</div>
						</div>
					</div>

					<div className="rounded-2xl border border-gray-200 bg-white p-6">
						<div className="flex items-center justify-between">
							<div>
								<p className="text-sm font-medium text-gray-500">전체 방문 기록</p>
								<p className="mt-1 text-3xl font-bold text-gray-900">
									{stats?.totalVisits || 0}
								</p>
							</div>
							<div className="flex h-12 w-12 items-center justify-center rounded-xl bg-accent-50">
								<MapPin className="h-6 w-6 text-accent-600" />
							</div>
						</div>
					</div>
				</div>

				{/* Menu */}
				<div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-2">
					<Link
						href="/admin/users"
						className="group rounded-2xl border border-gray-200 bg-white p-6 transition-all hover:border-gray-300 hover:shadow-sm"
					>
						<div className="flex items-center gap-4">
							<div className="flex h-10 w-10 items-center justify-center rounded-xl bg-primary-50 transition-colors group-hover:bg-primary-100">
								<Users className="h-5 w-5 text-primary-600" />
							</div>
							<div>
								<h3 className="font-bold text-gray-900">사용자 관리</h3>
								<p className="mt-0.5 text-sm text-gray-500">전체 사용자 조회 및 관리</p>
							</div>
						</div>
					</Link>

					<Link
						href="/admin/visits"
						className="group rounded-2xl border border-gray-200 bg-white p-6 transition-all hover:border-gray-300 hover:shadow-sm"
					>
						<div className="flex items-center gap-4">
							<div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent-50 transition-colors group-hover:bg-accent-100">
								<MapPin className="h-5 w-5 text-accent-600" />
							</div>
							<div>
								<h3 className="font-bold text-gray-900">방문 기록 관리</h3>
								<p className="mt-0.5 text-sm text-gray-500">전체 방문 기록 조회 및 삭제</p>
							</div>
						</div>
					</Link>
				</div>

				{/* Recent users */}
				<div className="rounded-2xl border border-gray-200 bg-white p-6">
					<h2 className="mb-4 text-lg font-bold text-gray-900">최근 가입 사용자</h2>
					<div className="overflow-x-auto">
						<table className="min-w-full">
							<thead>
								<tr className="border-b border-gray-100">
									<th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">
										ID
									</th>
									<th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">
										이메일
									</th>
									<th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">
										이름
									</th>
									<th className="px-4 py-3 text-left text-xs font-semibold uppercase tracking-wider text-gray-400">
										가입일
									</th>
								</tr>
							</thead>
							<tbody className="divide-y divide-gray-50">
								{stats?.recentUsers?.map((user) => (
									<tr key={user.id} className="transition-colors hover:bg-gray-50">
										<td className="px-4 py-3 text-sm font-medium text-gray-900">
											{user.id}
										</td>
										<td className="px-4 py-3 text-sm text-gray-600">
											{user.email}
										</td>
										<td className="px-4 py-3 text-sm text-gray-600">
											{user.name}
										</td>
										<td className="px-4 py-3 text-sm text-gray-400">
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
