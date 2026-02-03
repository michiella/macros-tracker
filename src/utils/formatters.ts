export function formatNumber(value: number, decimals: number = 1): string {
  if (Number.isInteger(value) || decimals === 0) {
    return Math.round(value).toString();
  }
  return value.toFixed(decimals);
}

export function formatMacroValue(value: number, unit: string): string {
  return `${formatNumber(value)}${unit}`;
}

export function formatDelta(value: number, unit: string): string {
  const sign = value >= 0 ? '+' : '';
  return `${sign}${formatNumber(value)}${unit}`;
}

export function formatCalories(value: number): string {
  return `${Math.round(value)} kcal`;
}
