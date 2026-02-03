import { useState } from 'react';
import type { MealSlotData, MealSlotType } from '../../types/meal.ts';
import { MEAL_SLOT_LABELS } from '../../types/meal.ts';
import type { Food } from '../../types/food.ts';
import { MealFoodItem } from './MealFoodItem.tsx';
import { AddFoodModal } from './AddFoodModal.tsx';
import { formatNumber } from '../../utils/formatters.ts';
import { useMealStore } from '../../store/mealStore.ts';
import { useCompareStore } from '../../store/compareStore.ts';

interface MealSlotProps {
  slotData: MealSlotData;
  slotType: MealSlotType;
}

export function MealSlot({ slotData, slotType }: MealSlotProps) {
  const [isOpen, setIsOpen] = useState(true);
  const [showAddModal, setShowAddModal] = useState(false);
  const addFoodToMeal = useMealStore(s => s.addFoodToMeal);
  const removeFoodFromMeal = useMealStore(s => s.removeFoodFromMeal);
  const updatePortion = useMealStore(s => s.updatePortion);
  const selectBaseline = useCompareStore(s => s.selectBaseline);

  const s = slotData.subtotal;

  return (
    <div className="bg-white rounded-lg border border-slate-200">
      <button
        onClick={() => setIsOpen(!isOpen)}
        className="w-full px-4 py-3 flex items-center justify-between hover:bg-slate-50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <span className={`text-xs transition-transform ${isOpen ? 'rotate-90' : ''}`}>&#9654;</span>
          <span className="font-semibold text-slate-700">{MEAL_SLOT_LABELS[slotType]}</span>
          <span className="text-xs text-slate-400">{slotData.foods.length} items</span>
        </div>
        <div className="flex items-center gap-3 text-xs">
          <span className="text-orange-600 font-medium">{formatNumber(s.calories, 0)} cal</span>
          <span className="text-blue-600">P {formatNumber(s.protein)}g</span>
          <span className="text-yellow-600">F {formatNumber(s.totalFat)}g</span>
          <span className="text-green-600">C {formatNumber(s.carbohydrates)}g</span>
        </div>
      </button>

      {isOpen && (
        <div className="px-4 pb-3 space-y-2">
          {slotData.foods.length === 0 ? (
            <p className="text-xs text-slate-400 text-center py-3">No foods added yet</p>
          ) : (
            slotData.foods.map(entry => (
              <MealFoodItem
                key={entry.id}
                entry={entry}
                onUpdatePortion={(g) => updatePortion(slotType, entry.id, g)}
                onRemove={() => removeFoodFromMeal(slotType, entry.id)}
                onCompare={() => selectBaseline(entry.food, entry.id, slotType)}
              />
            ))
          )}

          <button
            onClick={() => setShowAddModal(true)}
            className="w-full py-2 text-xs text-blue-500 hover:bg-blue-50 rounded-md transition-colors font-medium"
          >
            + Add Food
          </button>
        </div>
      )}

      {showAddModal && (
        <AddFoodModal
          slot={slotType}
          onAdd={(food: Food, portion: number) => addFoodToMeal(slotType, food, portion)}
          onClose={() => setShowAddModal(false)}
        />
      )}
    </div>
  );
}
