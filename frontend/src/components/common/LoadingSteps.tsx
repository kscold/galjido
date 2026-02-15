'use client';

import { useEffect, useState } from 'react';
import { CheckCircle2, Loader2 } from 'lucide-react';

interface Step {
	label: string;
	duration: number; // 밀리초
}

interface LoadingStepsProps {
	steps: Step[];
}

/**
 * 단계별 로딩 인디케이터
 */
export default function LoadingSteps({ steps }: LoadingStepsProps) {
	const [currentStep, setCurrentStep] = useState(0);

	useEffect(() => {
		if (currentStep >= steps.length - 1) return;

		const timer = setTimeout(() => {
			setCurrentStep((prev) => Math.min(prev + 1, steps.length - 1));
		}, steps[currentStep].duration);

		return () => clearTimeout(timer);
	}, [currentStep, steps]);

	return (
		<div className="space-y-4">
			{steps.map((step, index) => {
				const isActive = index === currentStep;
				const isCompleted = index < currentStep;

				return (
					<div key={index} className="flex items-center gap-3">
						{/* 아이콘 */}
						<div
							className={`flex h-8 w-8 items-center justify-center rounded-full transition-all ${
								isCompleted
									? 'bg-green-100 text-green-600'
									: isActive
										? 'bg-primary-100 text-primary-600'
										: 'bg-gray-100 text-gray-400'
							}`}
						>
							{isCompleted ? (
								<CheckCircle2 className="h-5 w-5" />
							) : isActive ? (
								<Loader2 className="h-5 w-5 animate-spin" />
							) : (
								<div className="h-2 w-2 rounded-full bg-current" />
							)}
						</div>

						{/* 라벨 */}
						<span
							className={`text-sm font-medium transition-all ${
								isActive
									? 'text-gray-900'
									: isCompleted
										? 'text-green-600'
										: 'text-gray-400'
							}`}
						>
							{step.label}
						</span>
					</div>
				);
			})}
		</div>
	);
}
