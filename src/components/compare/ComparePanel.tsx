import { useCompareStore } from '../../store/compareStore.ts';
import { useMealStore, useCurrentPlan } from '../../store/mealStore.ts';
import { CompareCard } from './CompareCard.tsx';
import { SwapSuggestions } from './SwapSuggestions.tsx';
import { FoodSearch } from '../search/FoodSearch.tsx';
import { computeMacrosForPortion, macroDelta } from '../../utils/calculations.ts';
import { formatDelta } from '../../utils/formatters.ts';
import type { Food } from '../../types/food.ts';

export function ComparePanel() {
  const baselineFood = useCompareStore(s => s.baselineFood);
  const baselineEntryId = useCompareStore(s => s.baselineEntryId);
  const baselineMealSlot = useCompareStore(s => s.baselineMealSlot);
  const alternativeFood = useCompareStore(s => s.alternativeFood);
  const setAlternative = useCompareStore(s => s.setAlternative);
  const clearComparison = useCompareStore(s => s.clearComparison);
  const swapFood = useMealStore(s => s.swapFood);
  const plan = useCurrentPlan();

  if (!baselineFood || !baselineEntryId || !baselineMealSlot) {
    return (
      <div className="bg-white rounded-lg border border-slate-200 p-8 text-center">
        <p className="text-slate-400 text-sm">
          Select a food from your meal plan to compare and find swaps.
        </p>
        <p className="text-slate-300 text-xs mt-1">
          Click "Swap" on any food item in the Meal Planner to get started.
        </p>
      </div>
    );
  }

  const entry = plan.meals[baselineMealSlot].foods.find(f => f.id === baselineEntryId);
  const portionGrams = entry?.portionGrams || 100;
  const baselineMacros = computeMacrosForPortion(baselineFood.macrosPer100g, portionGrams);
  const alternativeMacros = alternativeFood
    ? computeMacrosForPortion(alternativeFood.macrosPer100g, portionGrams)
    : null;
  const delta = alternativeMacros ? macroDelta(baselineMacros, alternativeMacros) : null;

  const handleSwap = (food: Food) => {
    swapFood(baselineMealSlot, baselineEntryId, food);
    clearComparison();
  };

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h2 className="text-lg font-bold text-slate-800">Compare & Swap</h2>
        <button
          onClick={clearComparison}
          className="text-xs text-slate-500 hover:text-slate-700"
        >
          Close
        </button>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <CompareCard
          label="Current"
          name={baselineFood.description}
          macros={baselineMacros}
          portionGrams={portionGrams}
        />

        {alternativeFood && alternativeMacros ? (
          <div className="space-y-2">
            <CompareCard
              label="Alternative"
              name={alternativeFood.description}
              macros={alternativeMacros}
              portionGrams={portionGrams}
            />
            <button
              onClick={() => handleSwap(alternativeFood)}
              className="w-full py-2 text-sm bg-blue-500 text-white rounded-lg font-medium hover:bg-blue-600 transition-colors"
            >
              Use this instead
            </button>
          </div>
        ) : (
          <div className="bg-white rounded-lg border border-slate-200 p-4 space-y-3">
            <p className="text-xs text-slate-400 uppercase tracking-wide">Find Alternative</p>
            <FoodSearch
              onSelectFood={setAlternative}
              placeholder="Search for alternative..."
              compact
            />
          </div>
        )}
      </div>

      {delta && (
        <div className="bg-slate-50 rounded-lg p-3 flex items-center justify-center gap-4 text-sm">
          <span className="text-slate-500 text-xs">Difference:</span>
          <span className={delta.calories <= 0 ? 'text-green-600' : 'text-red-500'}>
            {formatDelta(delta.calories, ' cal')}
          </span>
          <span className={delta.protein >= 0 ? 'text-green-600' : 'text-red-500'}>
            {formatDelta(delta.protein, 'g protein')}
          </span>
          <span className={delta.totalFat <= 0 ? 'text-green-600' : 'text-red-500'}>
            {formatDelta(delta.totalFat, 'g fat')}
          </span>
          <span className={delta.carbohydrates <= 0 ? 'text-green-600' : 'text-red-500'}>
            {formatDelta(delta.carbohydrates, 'g carbs')}
          </span>
        </div>
      )}

      {alternativeFood && (
        <button
          onClick={() => setAlternative(null)}
          className="text-xs text-blue-500 hover:underline"
        >
          Search for a different alternative
        </button>
      )}

      <SwapSuggestions />
    </div>
  );
}
