import { useState } from 'react';
import type { Food } from '../../types/food.ts';
import { formatNumber } from '../../utils/formatters.ts';

interface FoodDetailCardProps {
  food: Food;
  onSelect: () => void;
  compact?: boolean;
}

export function FoodDetailCard({ food, onSelect, compact = false }: FoodDetailCardProps) {
  const [expanded, setExpanded] = useState(false);
  const m = food.macrosPer100g;

  return (
    <div className="bg-white border border-slate-200 rounded-lg hover:border-blue-300 transition-colors">
      <div
        className={`flex items-center justify-between ${compact ? 'px-3 py-2' : 'px-4 py-3'} cursor-pointer`}
        onClick={() => setExpanded(!expanded)}
      >
        <div className="flex-1 min-w-0">
          <p className={`font-medium text-slate-800 truncate ${compact ? 'text-xs' : 'text-sm'}`}>
            {food.description}
          </p>
          {food.brandOwner && (
            <p className="text-xs text-slate-400 truncate">{food.brandOwner}</p>
          )}
        </div>
        <div className={`flex items-center gap-3 ml-3 ${compact ? 'text-xs' : 'text-xs'}`}>
          <span className="text-orange-600 font-medium">{formatNumber(m.calories, 0)} cal</span>
          <span className="text-blue-600">P {formatNumber(m.protein)}g</span>
          <span className="text-yellow-600">F {formatNumber(m.totalFat)}g</span>
          <span className="text-green-600">C {formatNumber(m.carbohydrates)}g</span>
          <button
            onClick={(e) => { e.stopPropagation(); onSelect(); }}
            className="ml-2 px-2.5 py-1 bg-blue-500 text-white rounded text-xs font-medium hover:bg-blue-600 transition-colors"
          >
            Add
          </button>
        </div>
      </div>

      {expanded && (
        <div className="px-4 pb-3 border-t border-slate-100 pt-3">
          <p className="text-xs text-slate-500 mb-2">Per 100g</p>
          <div className="grid grid-cols-4 gap-3 text-xs">
            <div>
              <span className="text-slate-400">Calories</span>
              <p className="font-semibold text-slate-700">{formatNumber(m.calories, 0)} kcal</p>
            </div>
            <div>
              <span className="text-slate-400">Protein</span>
              <p className="font-semibold text-blue-600">{formatNumber(m.protein)}g</p>
            </div>
            <div>
              <span className="text-slate-400">Fat</span>
              <p className="font-semibold text-yellow-600">{formatNumber(m.totalFat)}g</p>
            </div>
            <div>
              <span className="text-slate-400">Carbs</span>
              <p className="font-semibold text-green-600">{formatNumber(m.carbohydrates)}g</p>
            </div>
            <div>
              <span className="text-slate-400">Fiber</span>
              <p className="font-semibold text-slate-600">{formatNumber(m.fiber)}g</p>
            </div>
            <div>
              <span className="text-slate-400">Sugar</span>
              <p className="font-semibold text-slate-600">{formatNumber(m.sugar)}g</p>
            </div>
            <div>
              <span className="text-slate-400">Sodium</span>
              <p className="font-semibold text-slate-600">{formatNumber(m.sodium, 0)}mg</p>
            </div>
          </div>
          {food.servingSize && (
            <p className="text-xs text-slate-400 mt-2">
              Serving: {food.servingSize}g
              {food.householdServingText ? ` (${food.householdServingText})` : ''}
            </p>
          )}
          {food.ingredients && (
            <p className="text-xs text-slate-400 mt-1 line-clamp-2">
              Ingredients: {food.ingredients}
            </p>
          )}
        </div>
      )}
    </div>
  );
}
