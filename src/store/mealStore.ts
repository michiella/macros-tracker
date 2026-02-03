import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import { v4 as uuidv4 } from 'uuid';
import type { Food, Macros } from '../types/food.ts';
import type { MealSlotType, MealFoodEntry, DayPlan, MealSlotData } from '../types/meal.ts';
import { EMPTY_MACROS } from '../types/food.ts';
import { MEAL_SLOTS } from '../types/meal.ts';
import { computeMacrosForPortion, sumMacros } from '../utils/calculations.ts';

function createEmptyDayPlan(date: string): DayPlan {
  const meals = {} as Record<MealSlotType, MealSlotData>;
  for (const slot of MEAL_SLOTS) {
    meals[slot] = { type: slot, foods: [], subtotal: { ...EMPTY_MACROS } };
  }
  return { date, meals, dailyTotal: { ...EMPTY_MACROS } };
}

function recalcSlotSubtotal(slot: MealSlotData): MealSlotData {
  return {
    ...slot,
    subtotal: sumMacros(slot.foods.map(f => f.computedMacros)),
  };
}

function recalcDayPlan(plan: DayPlan): DayPlan {
  const meals = { ...plan.meals };
  for (const slot of MEAL_SLOTS) {
    meals[slot] = recalcSlotSubtotal(meals[slot]);
  }
  return {
    ...plan,
    meals,
    dailyTotal: sumMacros(MEAL_SLOTS.map(s => meals[s].subtotal)),
  };
}

interface MealState {
  plans: Record<string, DayPlan>;
  currentDate: string;
  setCurrentDate: (date: string) => void;
  addFoodToMeal: (slot: MealSlotType, food: Food, portionGrams: number) => void;
  removeFoodFromMeal: (slot: MealSlotType, entryId: string) => void;
  updatePortion: (slot: MealSlotType, entryId: string, newGrams: number) => void;
  swapFood: (slot: MealSlotType, entryId: string, newFood: Food) => void;
  clearDay: () => void;
}

export const useMealStore = create<MealState>()(
  persist(
    (set) => ({
      plans: {},
      currentDate: new Date().toISOString().split('T')[0],

      setCurrentDate: (date) => set({ currentDate: date }),

      addFoodToMeal: (slot, food, portionGrams) => set((state) => {
        const date = state.currentDate;
        const plan = state.plans[date] || createEmptyDayPlan(date);
        const entry: MealFoodEntry = {
          id: uuidv4(),
          food,
          portionGrams,
          computedMacros: computeMacrosForPortion(food.macrosPer100g, portionGrams),
        };
        const updatedSlot: MealSlotData = {
          ...plan.meals[slot],
          foods: [...plan.meals[slot].foods, entry],
        };
        const updatedPlan = recalcDayPlan({
          ...plan,
          meals: { ...plan.meals, [slot]: updatedSlot },
        });
        return { plans: { ...state.plans, [date]: updatedPlan } };
      }),

      removeFoodFromMeal: (slot, entryId) => set((state) => {
        const date = state.currentDate;
        const plan = state.plans[date];
        if (!plan) return state;
        const updatedSlot: MealSlotData = {
          ...plan.meals[slot],
          foods: plan.meals[slot].foods.filter(f => f.id !== entryId),
        };
        const updatedPlan = recalcDayPlan({
          ...plan,
          meals: { ...plan.meals, [slot]: updatedSlot },
        });
        return { plans: { ...state.plans, [date]: updatedPlan } };
      }),

      updatePortion: (slot, entryId, newGrams) => set((state) => {
        const date = state.currentDate;
        const plan = state.plans[date];
        if (!plan) return state;
        const updatedFoods = plan.meals[slot].foods.map(entry =>
          entry.id === entryId
            ? {
                ...entry,
                portionGrams: newGrams,
                computedMacros: computeMacrosForPortion(entry.food.macrosPer100g, newGrams),
              }
            : entry,
        );
        const updatedSlot: MealSlotData = { ...plan.meals[slot], foods: updatedFoods };
        const updatedPlan = recalcDayPlan({
          ...plan,
          meals: { ...plan.meals, [slot]: updatedSlot },
        });
        return { plans: { ...state.plans, [date]: updatedPlan } };
      }),

      swapFood: (slot, entryId, newFood) => set((state) => {
        const date = state.currentDate;
        const plan = state.plans[date];
        if (!plan) return state;
        const updatedFoods = plan.meals[slot].foods.map(entry =>
          entry.id === entryId
            ? {
                ...entry,
                food: newFood,
                computedMacros: computeMacrosForPortion(newFood.macrosPer100g, entry.portionGrams),
              }
            : entry,
        );
        const updatedSlot: MealSlotData = { ...plan.meals[slot], foods: updatedFoods };
        const updatedPlan = recalcDayPlan({
          ...plan,
          meals: { ...plan.meals, [slot]: updatedSlot },
        });
        return { plans: { ...state.plans, [date]: updatedPlan } };
      }),

      clearDay: () => set((state) => {
        const date = state.currentDate;
        const { [date]: _removed, ...rest } = state.plans;
        return { plans: rest };
      }),
    }),
    { name: 'macros-tracker-meals' },
  ),
);

// Reactive selector: subscribes to plans + currentDate so components re-render on changes
export function useCurrentPlan(): DayPlan {
  const currentDate = useMealStore(s => s.currentDate);
  const plan = useMealStore(s => s.plans[s.currentDate]);
  return plan || createEmptyDayPlan(currentDate);
}

export function useDailyTotal(): Macros {
  const plan = useMealStore(s => s.plans[s.currentDate]);
  return plan?.dailyTotal || EMPTY_MACROS;
}
