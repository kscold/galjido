'use client';

import { useState } from 'react';
import { Filter, X } from 'lucide-react';

interface MapFiltersProps {
	onFilterChange: (filters: FilterState) => void;
}

export interface FilterState {
	foodTypes: string[];
	minSatisfaction?: number;
	dateRange?: {
		start: Date;
		end: Date;
	};
}

const FOOD_TYPES = ['한식', '일식', '중식', '양식', '카페', '분식', '기타'];

export default function MapFilters({ onFilterChange }: MapFiltersProps) {
	const [isOpen, setIsOpen] = useState(false);
	const [selectedFoodTypes, setSelectedFoodTypes] = useState<string[]>([]);
	const [minSatisfaction, setMinSatisfaction] = useState<number | undefined>();

	const toggleFoodType = (type: string) => {
		const newTypes = selectedFoodTypes.includes(type)
			? selectedFoodTypes.filter((t) => t !== type)
			: [...selectedFoodTypes, type];

		setSelectedFoodTypes(newTypes);
		onFilterChange({
			foodTypes: newTypes,
			minSatisfaction,
		});
	};

	const handleSatisfactionChange = (value: number) => {
		setMinSatisfaction(value);
		onFilterChange({
			foodTypes: selectedFoodTypes,
			minSatisfaction: value,
		});
	};

	const resetFilters = () => {
		setSelectedFoodTypes([]);
		setMinSatisfaction(undefined);
		onFilterChange({
			foodTypes: [],
			minSatisfaction: undefined,
		});
	};

	const activeFilterCount = selectedFoodTypes.length + (minSatisfaction ? 1 : 0);

	return (
		<div className="relative">
			{/* Filter Button */}
			<button
				onClick={() => setIsOpen(!isOpen)}
				className="relative inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-4 py-2 text-sm font-medium text-gray-700 shadow-sm transition-all hover:bg-gray-50"
			>
				<Filter className="h-4 w-4" />
				필터
				{activeFilterCount > 0 && (
					<span className="absolute -right-1 -top-1 flex h-5 w-5 items-center justify-center rounded-full bg-primary-500 text-xs font-bold text-white">
						{activeFilterCount}
					</span>
				)}
			</button>

			{/* Filter Panel */}
			{isOpen && (
				<div className="absolute left-0 top-full z-10 mt-2 w-80 animate-fade-in rounded-xl border border-gray-200 bg-white p-4 shadow-xl">
					<div className="mb-4 flex items-center justify-between">
						<h3 className="font-semibold text-gray-900">필터</h3>
						<button onClick={() => setIsOpen(false)} className="rounded-full p-1 hover:bg-gray-100">
							<X className="h-4 w-4 text-gray-400" />
						</button>
					</div>

					{/* Food Types */}
					<div className="mb-4">
						<label className="mb-2 block text-sm font-medium text-gray-700">음식 종류</label>
						<div className="flex flex-wrap gap-2">
							{FOOD_TYPES.map((type) => (
								<button
									key={type}
									onClick={() => toggleFoodType(type)}
									className={`
                    rounded-full px-3 py-1.5 text-xs font-medium transition-all
                    ${
											selectedFoodTypes.includes(type)
												? 'bg-primary-500 text-white'
												: 'bg-gray-100 text-gray-700 hover:bg-gray-200'
										}
                  `}
								>
									{type}
								</button>
							))}
						</div>
					</div>

					{/* Satisfaction */}
					<div className="mb-4">
						<label className="mb-2 block text-sm font-medium text-gray-700">만족도</label>
						<div className="flex items-center gap-3">
							<input
								type="range"
								min="0"
								max="5"
								step="0.5"
								value={minSatisfaction || 0}
								onChange={(e) => handleSatisfactionChange(parseFloat(e.target.value))}
								className="flex-1"
							/>
							<span className="w-12 text-sm font-medium text-gray-700">
								{minSatisfaction?.toFixed(1) || '0.0'}+
							</span>
						</div>
					</div>

					{/* Actions */}
					<div className="flex gap-2">
						<button
							onClick={resetFilters}
							className="flex-1 rounded-lg border border-gray-200 px-4 py-2 text-sm font-medium text-gray-700 transition-colors hover:bg-gray-50"
						>
							초기화
						</button>
						<button
							onClick={() => setIsOpen(false)}
							className="flex-1 rounded-lg bg-primary-500 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-primary-600"
						>
							적용
						</button>
					</div>
				</div>
			)}
		</div>
	);
}
