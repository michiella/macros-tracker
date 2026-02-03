export interface Macros {
  calories: number;
  protein: number;
  totalFat: number;
  carbohydrates: number;
  fiber: number;
  sugar: number;
  sodium: number;
}

export interface Food {
  fdcId: number;
  description: string;
  dataType: string;
  brandOwner?: string;
  brandName?: string;
  ingredients?: string;
  category?: string;
  macrosPer100g: Macros;
  servingSize?: number;
  servingSizeUnit?: string;
  householdServingText?: string;
  macrosPerServing?: Macros;
}

export const EMPTY_MACROS: Macros = {
  calories: 0,
  protein: 0,
  totalFat: 0,
  carbohydrates: 0,
  fiber: 0,
  sugar: 0,
  sodium: 0,
};
