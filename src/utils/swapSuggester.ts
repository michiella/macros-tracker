import type { Food, Macros } from '../types/food.ts';
import type { MacroTargets } from '../types/targets.ts';
import type { SwapSuggestion } from '../types/compare.ts';
import { computeMacrosForPortion, macroDelta } from './calculations.ts';
import { formatDelta } from './formatters.ts';

function computeSwapScore(candidateMacros: Macros, idealGap: Macros): number {
  const calDiff = Math.abs(candidateMacros.calories - idealGap.calories);
  const protDiff = Math.abs(candidateMacros.protein - idealGap.protein);
  const fatDiff = Math.abs(candidateMacros.totalFat - idealGap.totalFat);
  const carbDiff = Math.abs(candidateMacros.carbohydrates - idealGap.carbohydrates);

  // Lower difference = higher score. Weight protein most heavily.
  let score = 1000;
  score -= calDiff * 1.0;
  score -= protDiff * 15;
  score -= fatDiff * 8;
  score -= carbDiff * 8;

  // Extra penalty for exceeding calorie target
  if (candidateMacros.calories > idealGap.calories) {
    score -= (candidateMacros.calories - idealGap.calories) * 2;
  }

  return score;
}

function buildSwapReason(delta: Macros): string {
  const parts: string[] = [];
  if (Math.abs(delta.calories) >= 5) parts.push(formatDelta(delta.calories, ' kcal'));
  if (Math.abs(delta.protein) >= 1) parts.push(formatDelta(delta.protein, 'g protein'));
  if (Math.abs(delta.totalFat) >= 1) parts.push(formatDelta(delta.totalFat, 'g fat'));
  if (Math.abs(delta.carbohydrates) >= 1) parts.push(formatDelta(delta.carbohydrates, 'g carbs'));
  return parts.length > 0 ? parts.join(', ') : 'Similar macros';
}

export function suggestSwaps(
  currentFood: Food,
  portionGrams: number,
  dailyTotalWithoutCurrent: Macros,
  targets: MacroTargets,
  candidates: Food[],
): SwapSuggestion[] {
  const idealGap: Macros = {
    calories: targets.calories - dailyTotalWithoutCurrent.calories,
    protein: targets.protein - dailyTotalWithoutCurrent.protein,
    totalFat: targets.totalFat - dailyTotalWithoutCurrent.totalFat,
    carbohydrates: targets.carbohydrates - dailyTotalWithoutCurrent.carbohydrates,
    fiber: 0,
    sugar: 0,
    sodium: 0,
  };

  const currentMacros = computeMacrosForPortion(currentFood.macrosPer100g, portionGrams);

  return candidates
    .filter(c => c.fdcId !== currentFood.fdcId)
    .map(candidate => {
      const candidateMacros = computeMacrosForPortion(candidate.macrosPer100g, portionGrams);
      const score = computeSwapScore(candidateMacros, idealGap);
      const delta = macroDelta(currentMacros, candidateMacros);
      const reason = buildSwapReason(delta);
      return { food: candidate, score, reason, delta };
    })
    .sort((a, b) => b.score - a.score)
    .slice(0, 5);
}
