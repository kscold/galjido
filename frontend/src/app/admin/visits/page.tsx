'use client';

import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { adminApi } from '@/lib/api/admin';
import { authApi } from '@/lib/api/auth';
import Link from 'next/link';

export default function AdminVisitsPage() {
	const router = useRouter();
	const [visits, setVisits] = useState<any[]>([]);
	const [page, setPage] = useState(0);
	const [totalPages, setTotalPages] = useState(0);
	const [loading, setLoading] = useState(true);

	useEffect(() => {
		const token = authApi.getToken();
		if (!token) {
			router.push('/admin/login');
			return;
		}

		fetchVisits();
	}, [page]);

	const fetchVisits = async () => {
		try {
			const response = await adminApi.getVisits(page, 20);
			setVisits(response.data.content || []);
			setTotalPages(response.data.totalPages || 0);
		} catch (err) {
			console.error('방문 기록 조회 실패:', err);
		} finally {
			setLoading(false);
		}
	};

	const handleDelete = async (visitId: number) => {
		if (!confirm('정말 이 방문 기록을 삭제하시겠습니까?')) return;

		try {
			await adminApi.deleteVisit(visitId);
			fetchVisits();
		} catch (err) {
			alert('방문 기록 삭제에 실패했습니다.');
		}
	};

	return (
		<div className="min-h-screen bg-slate-50">
			{/* Header */}
			<header className="bg-white shadow">
				<div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4 flex items-center gap-4">
					<Link href="/admin/dashboard" className="text-slate-600 hover:text-slate-900">
						← 대시보드
					</Link>
					<h1 className="text-2xl font-bold text-slate-900">방문 기록 관리</h1>
				</div>
			</header>

			{/* Main */}
			<main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
				<div className="bg-white rounded-xl shadow overflow-hidden">
					<div className="overflow-x-auto">
						<table className="min-w-full">
							<thead className="bg-slate-100">
								<tr>
									<th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">ID</th>
									<th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">장소명</th>
									<th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">주소</th>
									<th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">음식 종류</th>
									<th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">방문일</th>
									<th className="px-6 py-4 text-left text-sm font-semibold text-slate-700">작업</th>
								</tr>
							</thead>
							<tbody>
								{visits.map((visit) => (
									<tr key={visit.id} className="border-b hover:bg-slate-50">
										<td className="px-6 py-4 text-sm text-slate-900">{visit.id}</td>
										<td className="px-6 py-4 text-sm text-slate-900">{visit.placeName}</td>
										<td className="px-6 py-4 text-sm text-slate-600 max-w-xs truncate">
											{visit.address}
										</td>
										<td className="px-6 py-4 text-sm text-slate-600">{visit.foodType || '-'}</td>
										<td className="px-6 py-4 text-sm text-slate-600">
											{visit.visitedAt ? new Date(visit.visitedAt).toLocaleDateString('ko-KR') : '-'}
										</td>
										<td className="px-6 py-4 text-sm">
											<button
												onClick={() => handleDelete(visit.id)}
												className="text-red-600 hover:text-red-800 font-medium"
											>
												삭제
											</button>
										</td>
									</tr>
								))}
							</tbody>
						</table>
					</div>

					{/* Pagination */}
					<div className="px-6 py-4 flex items-center justify-between border-t">
						<button
							onClick={() => setPage((p) => Math.max(0, p - 1))}
							disabled={page === 0}
							className="px-4 py-2 border rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
						>
							이전
						</button>
						<span className="text-sm text-slate-600">
							{page + 1} / {totalPages}
						</span>
						<button
							onClick={() => setPage((p) => p + 1)}
							disabled={page >= totalPages - 1}
							className="px-4 py-2 border rounded-lg disabled:opacity-50 disabled:cursor-not-allowed"
						>
							다음
						</button>
					</div>
				</div>
			</main>
		</div>
	);
}
