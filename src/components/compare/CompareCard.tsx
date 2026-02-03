import type { Macros } from '../../types/food.ts';
import { formatNumber } from '../../utils/formatters.ts';

interface CompareCardProps {
  label: string;
  name: string;
  macros: Macros;
  portionGrams: number;
}

export function CompareCard({ label, name, macros, portionGrams }: CompareCardProps) {
  return (
    <div className="bg-white rounded-lg border border-slate-200 p-4 space-y-3">
      <div>
        <p className="text-xs text-slate-400 uppercase tracking-wide">{label}</p>
        <p className="font-medium text-slate-800 text-sm truncate">{name}</p>
        <p className="text-xs text-slate-400">{portionGrams}g serving</p>
      </div>
      <div className="space-y-2">
        {([
          { label: 'Calories', value: macros.calories, unit: 'kcal', color: 'bg-orange-500' },
          { label: 'Protein', value: macros.protein, unit: 'g', color: 'bg-blue-500' },
          { label: 'Fat', value: macros.totalFat, unit: 'g', color: 'bg-yellow-500' },
          { label: 'Carbs', value: macros.carbohydrates, unit: 'g', color: 'bg-green-500' },
          { label: 'Fiber', value: macros.fiber, unit: 'g', color: 'bg-teal-500' },
          { label: 'Sugar', value: macros.sugar, unit: 'g', color: 'bg-pink-500' },
        ]).map(row => (
          <div key={row.label} className="flex items-center justify-between text-xs">
            <span className="text-slate-500">{row.label}</span>
            <div className="flex items-center gap-2">
              <div className="w-20 h-1.5 bg-slate-100 rounded-full overflow-hidden">
                <div
                  className={`h-full rounded-full ${row.color}`}
                  style={{ width: `${Math.min((row.value / (row.unit === 'kcal' ? 500 : 50)) * 100, 100)}%` }}
                />
              </div>
              <span className="font-medium text-slate-700 w-16 text-right">
                {formatNumber(row.value)} {row.unit}
              </span>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
