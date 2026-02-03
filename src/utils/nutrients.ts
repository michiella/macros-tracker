import type { Macros, Food } from '../types/food.ts';
import type { USDASearchResultFood, USDASearchNutrient } from '../types/usda.ts';
import { scaleMacros } from './calculations.ts';

export const NUTRIENT_IDS = {
  ENERGY: 1008,
  PROTEIN: 1003,
  TOTAL_FAT: 1004,
  CARBOHYDRATES: 1005,
  FIBER: 1079,
  SUGAR: 2000,
  SODIUM: 1093,
} as const;

function extractNutrient(nutrients: USDASearchNutrient[], nutrientId: number): number {
  const found = nutrients.find(n => n.nutrientId === nutrientId);
  return found?.value ?? 0;
}

function extractMacros(nutrients: USDASearchNutrient[]): Macros {
  return {
    calories: extractNutrient(nutrients, NUTRIENT_IDS.ENERGY),
    protein: extractNutrient(nutrients, NUTRIENT_IDS.PROTEIN),
    totalFat: extractNutrient(nutrients, NUTRIENT_IDS.TOTAL_FAT),
    carbohydrates: extractNutrient(nutrients, NUTRIENT_IDS.CARBOHYDRATES),
    fiber: extractNutrient(nutrients, NUTRIENT_IDS.FIBER),
    sugar: extractNutrient(nutrients, NUTRIENT_IDS.SUGAR),
    sodium: extractNutrient(nutrients, NUTRIENT_IDS.SODIUM),
  };
}

export function normalizeSearchResult(raw: USDASearchResultFood): Food {
  const macrosPer100g = extractMacros(raw.foodNutrients);
  const servingSize = raw.servingSize;
  const macrosPerServing = servingSize
    ? scaleMacros(macrosPer100g, servingSize / 100)
    : undefined;

  return {
    fdcId: raw.fdcId,
    description: raw.description,
    dataType: raw.dataType,
    brandOwner: raw.brandOwner,
    brandName: raw.brandName,
    ingredients: raw.ingredients,
    macrosPer100g,
    servingSize,
    servingSizeUnit: raw.servingSizeUnit,
    householdServingText: raw.householdServingFullText,
    macrosPerServing,
  };
}

export function normalizeSearchResults(foods: USDASearchResultFood[]): Food[] {
  return foods.map(normalizeSearchResult);
}
