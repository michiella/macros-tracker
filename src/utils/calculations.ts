import type { Macros } from '../types/food.ts';

export function scaleMacros(macros: Macros, factor: number): Macros {
  return {
    calories: Math.round(macros.calories * factor * 10) / 10,
    protein: Math.round(macros.protein * factor * 10) / 10,
    totalFat: Math.round(macros.totalFat * factor * 10) / 10,
    carbohydrates: Math.round(macros.carbohydrates * factor * 10) / 10,
    fiber: Math.round(macros.fiber * factor * 10) / 10,
    sugar: Math.round(macros.sugar * factor * 10) / 10,
    sodium: Math.round(macros.sodium * factor * 10) / 10,
  };
}

export function sumMacros(items: Macros[]): Macros {
  return items.reduce(
    (acc, m) => ({
      calories: acc.calories + m.calories,
      protein: acc.protein + m.protein,
      totalFat: acc.totalFat + m.totalFat,
      carbohydrates: acc.carbohydrates + m.carbohydrates,
      fiber: acc.fiber + m.fiber,
      sugar: acc.sugar + m.sugar,
      sodium: acc.sodium + m.sodium,
    }),
    { calories: 0, protein: 0, totalFat: 0, carbohydrates: 0, fiber: 0, sugar: 0, sodium: 0 },
  );
}

export function computeMacrosForPortion(macrosPer100g: Macros, portionGrams: number): Macros {
  return scaleMacros(macrosPer100g, portionGrams / 100);
}

export function macroDelta(baseline: Macros, alternative: Macros): Macros {
  return {
    calories: alternative.calories - baseline.calories,
    protein: alternative.protein - baseline.protein,
    totalFat: alternative.totalFat - baseline.totalFat,
    carbohydrates: alternative.carbohydrates - baseline.carbohydrates,
    fiber: alternative.fiber - baseline.fiber,
    sugar: alternative.sugar - baseline.sugar,
    sodium: alternative.sodium - baseline.sodium,
  };
}
