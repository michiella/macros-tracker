import { create } from 'zustand';
import type { Food } from '../types/food.ts';
import type { MealSlotType } from '../types/meal.ts';
import type { SwapSuggestion } from '../types/compare.ts';

interface CompareState {
  baselineFood: Food | null;
  baselineEntryId: string | null;
  baselineMealSlot: MealSlotType | null;
  alternativeFood: Food | null;
  suggestions: SwapSuggestion[];
  isComparing: boolean;

  selectBaseline: (food: Food, entryId: string, slot: MealSlotType) => void;
  setAlternative: (food: Food | null) => void;
  setSuggestions: (suggestions: SwapSuggestion[]) => void;
  clearComparison: () => void;
}

export const useCompareStore = create<CompareState>()((set) => ({
  baselineFood: null,
  baselineEntryId: null,
  baselineMealSlot: null,
  alternativeFood: null,
  suggestions: [],
  isComparing: false,

  selectBaseline: (food, entryId, slot) =>
    set({
      baselineFood: food,
      baselineEntryId: entryId,
      baselineMealSlot: slot,
      alternativeFood: null,
      suggestions: [],
      isComparing: true,
    }),

  setAlternative: (food) => set({ alternativeFood: food }),

  setSuggestions: (suggestions) => set({ suggestions }),

  clearComparison: () =>
    set({
      baselineFood: null,
      baselineEntryId: null,
      baselineMealSlot: null,
      alternativeFood: null,
      suggestions: [],
      isComparing: false,
    }),
}));
