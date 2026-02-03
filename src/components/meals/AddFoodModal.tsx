import { useState } from 'react';
import { FoodSearch } from '../search/FoodSearch.tsx';
import type { Food } from '../../types/food.ts';
import type { MealSlotType } from '../../types/meal.ts';
import { MEAL_SLOT_LABELS } from '../../types/meal.ts';
import { computeMacrosForPortion } from '../../utils/calculations.ts';
import { formatNumber } from '../../utils/formatters.ts';

interface AddFoodModalProps {
  slot: MealSlotType;
  onAdd: (food: Food, portionGrams: number) => void;
  onClose: () => void;
}

export function AddFoodModal({ slot, onAdd, onClose }: AddFoodModalProps) {
  const [selectedFood, setSelectedFood] = useState<Food | null>(null);
  const [portionGrams, setPortionGrams] = useState(100);

  const preview = selectedFood
    ? computeMacrosForPortion(selectedFood.macrosPer100g, portionGrams)
    : null;

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-lg max-h-[90vh] flex flex-col">
        <div className="px-5 py-4 border-b border-slate-200 flex items-center justify-between">
          <h2 className="text-lg font-semibold text-slate-800">
            Add to {MEAL_SLOT_LABELS[slot]}
          </h2>
          <button
            onClick={onClose}
            className="text-slate-400 hover:text-slate-600 text-xl leading-none"
          >
            &times;
          </button>
        </div>

        <div className="p-5 flex-1 overflow-y-auto space-y-4">
          {!selectedFood ? (
            <FoodSearch onSelectFood={setSelectedFood} />
          ) : (
            <div className="space-y-4">
              <div className="bg-blue-50 rounded-lg p-4">
                <p className="font-medium text-slate-800 text-sm">{selectedFood.description}</p>
                {selectedFood.brandOwner && (
                  <p className="text-xs text-slate-500">{selectedFood.brandOwner}</p>
                )}
                <button
                  onClick={() => setSelectedFood(null)}
                  className="text-xs text-blue-600 hover:underline mt-1"
                >
                  Change food
                </button>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">
                  Portion (grams)
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="number"
                    value={portionGrams}
                    onChange={(e) => setPortionGrams(Math.max(1, Number(e.target.value)))}
                    min={1}
                    className="w-24 px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
                  />
                  <div className="flex gap-1">
                    {[50, 100, 150, 200].map(g => (
                      <button
                        key={g}
                        onClick={() => setPortionGrams(g)}
                        className={`px-2 py-1 text-xs rounded ${
                          portionGrams === g
                            ? 'bg-blue-500 text-white'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        {g}g
                      </button>
                    ))}
                    {selectedFood.servingSize && (
                      <button
                        onClick={() => setPortionGrams(selectedFood.servingSize!)}
                        className={`px-2 py-1 text-xs rounded ${
                          portionGrams === selectedFood.servingSize
                            ? 'bg-blue-500 text-white'
                            : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                        }`}
                      >
                        1 serving ({selectedFood.servingSize}g)
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {preview && (
                <div className="bg-slate-50 rounded-lg p-3">
                  <p className="text-xs text-slate-500 mb-2">Macros for {portionGrams}g</p>
                  <div className="grid grid-cols-4 gap-2 text-sm">
                    <div className="text-center">
                      <p className="font-bold text-orange-600">{formatNumber(preview.calories, 0)}</p>
                      <p className="text-xs text-slate-400">kcal</p>
                    </div>
                    <div className="text-center">
                      <p className="font-bold text-blue-600">{formatNumber(preview.protein)}g</p>
                      <p className="text-xs text-slate-400">protein</p>
                    </div>
                    <div className="text-center">
                      <p className="font-bold text-yellow-600">{formatNumber(preview.totalFat)}g</p>
                      <p className="text-xs text-slate-400">fat</p>
                    </div>
                    <div className="text-center">
                      <p className="font-bold text-green-600">{formatNumber(preview.carbohydrates)}g</p>
                      <p className="text-xs text-slate-400">carbs</p>
                    </div>
                  </div>
                </div>
              )}
            </div>
          )}
        </div>

        {selectedFood && (
          <div className="px-5 py-4 border-t border-slate-200 flex justify-end gap-2">
            <button
              onClick={onClose}
              className="px-4 py-2 text-sm text-slate-600 hover:bg-slate-100 rounded-md"
            >
              Cancel
            </button>
            <button
              onClick={() => { onAdd(selectedFood, portionGrams); onClose(); }}
              className="px-4 py-2 text-sm bg-blue-500 text-white rounded-md hover:bg-blue-600 font-medium"
            >
              Add to {MEAL_SLOT_LABELS[slot]}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
