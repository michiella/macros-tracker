import { useMealStore, useCurrentPlan } from '../../store/mealStore.ts';
import { MEAL_SLOTS } from '../../types/meal.ts';
import { MealSlot } from './MealSlot.tsx';
import { TargetsSummary } from '../targets/TargetsSummary.tsx';
import { formatNumber } from '../../utils/formatters.ts';

export function MealPlanner() {
  const currentDate = useMealStore(s => s.currentDate);
  const setCurrentDate = useMealStore(s => s.setCurrentDate);
  const plan = useCurrentPlan();
  const clearDay = useMealStore(s => s.clearDay);

  return (
    <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
      <div className="lg:col-span-2 space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-3">
            <h2 className="text-lg font-bold text-slate-800">Meal Planner</h2>
            <input
              type="date"
              value={currentDate}
              onChange={(e) => setCurrentDate(e.target.value)}
              className="px-2 py-1 border border-slate-300 rounded text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
          </div>
          <button
            onClick={clearDay}
            className="text-xs text-red-500 hover:text-red-700"
          >
            Clear Day
          </button>
        </div>

        <div className="bg-blue-50 rounded-lg px-4 py-3 flex items-center justify-between">
          <span className="text-sm font-medium text-slate-600">Daily Total</span>
          <div className="flex items-center gap-4 text-sm">
            <span className="text-orange-600 font-bold">{formatNumber(plan.dailyTotal.calories, 0)} cal</span>
            <span className="text-blue-600 font-semibold">P {formatNumber(plan.dailyTotal.protein)}g</span>
            <span className="text-yellow-600 font-semibold">F {formatNumber(plan.dailyTotal.totalFat)}g</span>
            <span className="text-green-600 font-semibold">C {formatNumber(plan.dailyTotal.carbohydrates)}g</span>
          </div>
        </div>

        {MEAL_SLOTS.map(slot => (
          <MealSlot key={slot} slotData={plan.meals[slot]} slotType={slot} />
        ))}
      </div>

      <div className="space-y-4">
        <TargetsSummary />
      </div>
    </div>
  );
}
