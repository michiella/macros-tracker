import type { MealFoodEntry } from '../../types/meal.ts';
import { formatNumber } from '../../utils/formatters.ts';

interface MealFoodItemProps {
  entry: MealFoodEntry;
  onUpdatePortion: (grams: number) => void;
  onRemove: () => void;
  onCompare: () => void;
}

export function MealFoodItem({ entry, onUpdatePortion, onRemove, onCompare }: MealFoodItemProps) {
  const m = entry.computedMacros;

  return (
    <div className="flex items-center gap-3 py-2 px-3 bg-slate-50 rounded-md group">
      <div className="flex-1 min-w-0">
        <p className="text-sm font-medium text-slate-700 truncate">{entry.food.description}</p>
        <div className="flex items-center gap-2 text-xs text-slate-400 mt-0.5">
          <span className="text-orange-500">{formatNumber(m.calories, 0)} cal</span>
          <span className="text-blue-500">P {formatNumber(m.protein)}g</span>
          <span className="text-yellow-500">F {formatNumber(m.totalFat)}g</span>
          <span className="text-green-500">C {formatNumber(m.carbohydrates)}g</span>
        </div>
      </div>

      <div className="flex items-center gap-2">
        <input
          type="number"
          value={entry.portionGrams}
          onChange={(e) => onUpdatePortion(Math.max(1, Number(e.target.value)))}
          min={1}
          className="w-16 px-2 py-1 text-xs border border-slate-200 rounded text-center focus:outline-none focus:ring-1 focus:ring-blue-500"
        />
        <span className="text-xs text-slate-400">g</span>
      </div>

      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
        <button
          onClick={onCompare}
          className="p-1 text-slate-400 hover:text-blue-500 text-xs"
          title="Compare & swap"
        >
          Swap
        </button>
        <button
          onClick={onRemove}
          className="p-1 text-slate-400 hover:text-red-500 text-xs"
          title="Remove"
        >
          &times;
        </button>
      </div>
    </div>
  );
}
