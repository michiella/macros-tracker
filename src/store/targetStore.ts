import { create } from 'zustand';
import { persist } from 'zustand/middleware';
import type { MacroTargets } from '../types/targets.ts';

export type DisplayMode = 'grams' | 'percent';

interface TargetState {
  targets: MacroTargets;
  displayMode: DisplayMode;
  setTargets: (targets: MacroTargets) => void;
  setDisplayMode: (mode: DisplayMode) => void;
}

export const useTargetStore = create<TargetState>()(
  persist(
    (set) => ({
      targets: {
        calories: 2000,
        protein: 150,
        totalFat: 65,
        carbohydrates: 250,
      },
      displayMode: 'grams' as DisplayMode,

      setTargets: (targets) => set({ targets }),
      setDisplayMode: (displayMode) => set({ displayMode }),
    }),
    { name: 'macros-tracker-targets' },
  ),
);

// Shared helpers
const CALS_PER_GRAM = { protein: 4, totalFat: 9, carbohydrates: 4 } as const;
export type MacroKey = keyof typeof CALS_PER_GRAM;

export function gramsToPercent(grams: number, key: MacroKey, calories: number): number {
  if (calories <= 0) return 0;
  return Math.round((grams * CALS_PER_GRAM[key] / calories) * 100);
}

export function percentToGrams(pct: number, key: MacroKey, calories: number): number {
  if (calories <= 0) return 0;
  return Math.round((pct / 100) * calories / CALS_PER_GRAM[key]);
}

export const MACRO_FIELDS: { key: MacroKey; label: string; color: string; barColor: string }[] = [
  { key: 'protein', label: 'Protein', color: 'text-blue-600', barColor: 'bg-blue-500' },
  { key: 'totalFat', label: 'Fat', color: 'text-yellow-600', barColor: 'bg-yellow-500' },
  { key: 'carbohydrates', label: 'Carbs', color: 'text-green-600', barColor: 'bg-green-500' },
];
