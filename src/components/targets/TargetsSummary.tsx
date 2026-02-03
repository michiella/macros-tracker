import { useDailyTotal } from '../../store/mealStore.ts';
import { useTargetStore, gramsToPercent, MACRO_FIELDS } from '../../store/targetStore.ts';
import { ProgressBar } from './ProgressBar.tsx';

export function TargetsSummary() {
  const dailyTotal = useDailyTotal();
  const targets = useTargetStore(s => s.targets);
  const mode = useTargetStore(s => s.displayMode);
  const setMode = useTargetStore(s => s.setDisplayMode);

  const macroBars = MACRO_FIELDS.map(({ key, label, barColor }) => {
    const currentGrams = key === 'protein' ? dailyTotal.protein
      : key === 'totalFat' ? dailyTotal.totalFat
      : dailyTotal.carbohydrates;

    if (mode === 'grams') {
      return { label, current: currentGrams, target: targets[key], unit: 'g', color: barColor };
    }

    // Both use targets.calories as the base so the bar fills proportionally
    const currentPct = gramsToPercent(currentGrams, key, targets.calories);
    const targetPct = gramsToPercent(targets[key], key, targets.calories);
    return { label, current: currentPct, target: targetPct, unit: '%', color: barColor };
  });

  return (
    <div className="bg-white rounded-lg border border-slate-200 p-4 space-y-3">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-slate-700 text-sm">Daily Targets</h3>
        <div className="flex bg-slate-100 rounded-md p-0.5">
          <button
            onClick={() => setMode('grams')}
            className={`px-2 py-0.5 text-xs rounded transition-colors ${
              mode === 'grams' ? 'bg-white text-slate-700 shadow-sm font-medium' : 'text-slate-500'
            }`}
          >
            g
          </button>
          <button
            onClick={() => setMode('percent')}
            className={`px-2 py-0.5 text-xs rounded transition-colors ${
              mode === 'percent' ? 'bg-white text-slate-700 shadow-sm font-medium' : 'text-slate-500'
            }`}
          >
            % cal
          </button>
        </div>
      </div>

      <ProgressBar
        label="Calories"
        current={dailyTotal.calories}
        target={targets.calories}
        unit="kcal"
        color="bg-orange-500"
      />
      {macroBars.map(bar => (
        <ProgressBar key={bar.label} {...bar} />
      ))}
    </div>
  );
}
