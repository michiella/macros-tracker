import type { Food, Macros } from './food.ts';

export interface SwapSuggestion {
  food: Food;
  score: number;
  reason: string;
  delta: Macros;
}
