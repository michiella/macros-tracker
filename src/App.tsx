import { useState } from 'react';
import { Layout } from './components/layout/Layout.tsx';
import { Dashboard } from './components/dashboard/Dashboard.tsx';
import { MealPlanner } from './components/meals/MealPlanner.tsx';
import { FoodSearch } from './components/search/FoodSearch.tsx';
import { ComparePanel } from './components/compare/ComparePanel.tsx';
import { useCompareStore } from './store/compareStore.ts';
import { useMealStore } from './store/mealStore.ts';
import type { View } from './components/layout/Header.tsx';
import type { Food } from './types/food.ts';
import type { MealSlotType } from './types/meal.ts';

export default function App() {
  const [currentView, setCurrentView] = useState<View>('dashboard');
  const isComparing = useCompareStore(s => s.isComparing);
  const [addFoodModal, setAddFoodModal] = useState<{ food: Food; slot: MealSlotType } | null>(null);
  const addFoodToMeal = useMealStore(s => s.addFoodToMeal);

  const handleSearchSelect = (food: Food) => {
    setAddFoodModal({ food, slot: 'snacks' });
  };

  return (
    <Layout currentView={currentView} onNavigate={setCurrentView}>
      {currentView === 'dashboard' && <Dashboard />}

      {currentView === 'meals' && (
        <div className="space-y-6">
          {isComparing && <ComparePanel />}
          <MealPlanner />
        </div>
      )}

      {currentView === 'search' && (
        <div className="space-y-6">
          <h2 className="text-lg font-bold text-slate-800">Food Search</h2>
          <FoodSearch onSelectFood={handleSearchSelect} />
        </div>
      )}

      {addFoodModal && (
        <QuickAddModal
          food={addFoodModal.food}
          onAdd={(portion, slot) => {
            addFoodToMeal(slot, addFoodModal.food, portion);
            setAddFoodModal(null);
          }}
          onClose={() => setAddFoodModal(null)}
        />
      )}
    </Layout>
  );
}

function QuickAddModal({ food, onAdd, onClose }: {
  food: Food;
  onAdd: (portion: number, slot: MealSlotType) => void;
  onClose: () => void;
}) {
  const [portion, setPortion] = useState(food.servingSize || 100);
  const [slot, setSlot] = useState<MealSlotType>('snacks');
  const slots: MealSlotType[] = ['breakfast', 'lunch', 'dinner', 'snacks'];

  return (
    <div className="fixed inset-0 bg-black/40 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl shadow-xl w-full max-w-sm p-5 space-y-4">
        <h3 className="font-semibold text-slate-800">Add {food.description}</h3>

        <div>
          <label className="block text-sm text-slate-600 mb-1">Meal</label>
          <div className="flex gap-1">
            {slots.map(s => (
              <button
                key={s}
                onClick={() => setSlot(s)}
                className={`px-3 py-1.5 text-xs rounded capitalize ${
                  slot === s ? 'bg-blue-500 text-white' : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {s}
              </button>
            ))}
          </div>
        </div>

        <div>
          <label className="block text-sm text-slate-600 mb-1">Portion (grams)</label>
          <input
            type="number"
            value={portion}
            onChange={(e) => setPortion(Math.max(1, Number(e.target.value)))}
            min={1}
            className="w-full px-3 py-2 border border-slate-300 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>

        <div className="flex justify-end gap-2">
          <button onClick={onClose} className="px-4 py-2 text-sm text-slate-600 hover:bg-slate-100 rounded-md">
            Cancel
          </button>
          <button
            onClick={() => onAdd(portion, slot)}
            className="px-4 py-2 text-sm bg-blue-500 text-white rounded-md hover:bg-blue-600 font-medium"
          >
            Add
          </button>
        </div>
      </div>
    </div>
  );
}
