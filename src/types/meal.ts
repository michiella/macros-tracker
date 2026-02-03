import type { Food, Macros } from './food.ts';

export type MealSlotType = 'breakfast' | 'lunch' | 'dinner' | 'snacks';

export const MEAL_SLOT_LABELS: Record<MealSlotType, string> = {
  breakfast: 'Breakfast',
  lunch: 'Lunch',
  dinner: 'Dinner',
  snacks: 'Snacks',
};

export const MEAL_SLOTS: MealSlotType[] = ['breakfast', 'lunch', 'dinner', 'snacks'];

export interface MealFoodEntry {
  id: string;
  food: Food;
  portionGrams: number;
  computedMacros: Macros;
}

export interface MealSlotData {
  type: MealSlotType;
  foods: MealFoodEntry[];
  subtotal: Macros;
}

export interface DayPlan {
  date: string;
  meals: Record<MealSlotType, MealSlotData>;
  dailyTotal: Macros;
}
