import { useState, useEffect } from 'react';
import { useCompareStore } from '../../store/compareStore.ts';
import { useMealStore, useDailyTotal, useCurrentPlan } from '../../store/mealStore.ts';
import { useTargetStore } from '../../store/targetStore.ts';
import { useFoodSearch } from '../../hooks/useFoodSearch.ts';
import { suggestSwaps } from '../../utils/swapSuggester.ts';
import { computeMacrosForPortion, sumMacros } from '../../utils/calculations.ts';
import { formatNumber, formatDelta } from '../../utils/formatters.ts';
import type { SwapSuggestion } from '../../types/compare.ts';

export function SwapSuggestions() {
  const baselineFood = useCompareStore(s => s.baselineFood);
  const baselineEntryId = useCompareStore(s => s.baselineEntryId);
  const baselineMealSlot = useCompareStore(s => s.baselineMealSlot);
  const swapFood = useMealStore(s => s.swapFood);
  const clearComparison = useCompareStore(s => s.clearComparison);
  const dailyTotal = useDailyTotal();
  const targets = useTargetStore(s => s.targets);
  const plan = useCurrentPlan();

  const searchTerm = baselineFood?.description.split(',')[0] || '';
  const { results } = useFoodSearch(searchTerm);
  const [suggestions, setSuggestions] = useState<SwapSuggestion[]>([]);

  useEffect(() => {
    if (!baselineFood || !baselineEntryId || !baselineMealSlot || results.length === 0) {
      setSuggestions([]);
      return;
    }

    // Find the entry to get its portion
    const entry = plan.meals[baselineMealSlot].foods.find(f => f.id === baselineEntryId);
    if (!entry) return;

    const currentMacros = computeMacrosForPortion(baselineFood.macrosPer100g, entry.portionGrams);
    const dailyWithout = sumMacros([dailyTotal, {
      calories: -currentMacros.calories,
      protein: -currentMacros.protein,
      totalFat: -currentMacros.totalFat,
      carbohydrates: -currentMacros.carbohydrates,
      fiber: -currentMacros.fiber,
      sugar: -currentMacros.sugar,
      sodium: -currentMacros.sodium,
    }]);

    const swaps = suggestSwaps(baselineFood, entry.portionGrams, dailyWithout, targets, results);
    setSuggestions(swaps);
  }, [baselineFood, baselineEntryId, baselineMealSlot, results, dailyTotal, targets, plan]);

  if (!baselineFood || suggestions.length === 0) return null;

  const handleSwap = (suggestion: SwapSuggestion) => {
    if (baselineMealSlot && baselineEntryId) {
      swapFood(baselineMealSlot, baselineEntryId, suggestion.food);
      clearComparison();
    }
  };

  return (
    <div className="bg-white rounded-lg border border-slate-200 p-4 space-y-3">
      <h3 className="font-semibold text-slate-700 text-sm">Suggested Swaps</h3>
      <p className="text-xs text-slate-400">Alternatives that better fit your macro targets</p>

      <div className="space-y-2">
        {suggestions.map(suggestion => (
          <div
            key={suggestion.food.fdcId}
            className="flex items-center justify-between p-3 bg-slate-50 rounded-md"
          >
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-slate-700 truncate">
                {suggestion.food.description}
              </p>
              <p className="text-xs text-slate-500 mt-0.5">{suggestion.reason}</p>
              <div className="flex gap-2 mt-1 text-xs">
                <span className="text-orange-500">
                  {formatDelta(suggestion.delta.calories, ' cal')}
                </span>
                <span className="text-blue-500">
                  {formatDelta(suggestion.delta.protein, 'g P')}
                </span>
                <span className="text-yellow-500">
                  {formatDelta(suggestion.delta.totalFat, 'g F')}
                </span>
                <span className="text-green-500">
                  {formatDelta(suggestion.delta.carbohydrates, 'g C')}
                </span>
              </div>
            </div>
            <div className="ml-3 flex items-center gap-2">
              <span className="text-xs text-slate-400">
                {formatNumber(suggestion.food.macrosPer100g.calories, 0)} cal/100g
              </span>
              <button
                onClick={() => handleSwap(suggestion)}
                className="px-3 py-1.5 text-xs bg-blue-500 text-white rounded font-medium hover:bg-blue-600 transition-colors"
              >
                Swap
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
