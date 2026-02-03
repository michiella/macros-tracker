import { useState } from 'react';
import { useTargetStore, gramsToPercent, percentToGrams, MACRO_FIELDS } from '../../store/targetStore.ts';
import type { MacroTargets as MacroTargetsType } from '../../types/targets.ts';

export function MacroTargets() {
  const targets = useTargetStore(s => s.targets);
  const setTargets = useTargetStore(s => s.setTargets);
  const mode = useTargetStore(s => s.displayMode);
  const setMode = useTargetStore(s => s.setDisplayMode);

  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState<MacroTargetsType>(targets);

  const startEditing = () => {
    setDraft(targets);
    setEditing(true);
  };

  const draftTotalPct = MACRO_FIELDS.reduce(
    (sum, { key }) => sum + gramsToPercent(draft[key], key, draft.calories), 0,
  );
  const canSave = mode === 'grams' || draftTotalPct === 100;

  const save = () => {
    if (!canSave) return;
    setTargets(draft);
    setEditing(false);
  };

  const formatValue = (key: typeof MACRO_FIELDS[number]['key'], grams: number, cal: number) =>
    mode === 'grams' ? `${grams}g` : `${gramsToPercent(grams, key, cal)}%`;

  const totalPct = MACRO_FIELDS.reduce(
    (sum, { key }) => sum + gramsToPercent(targets[key], key, targets.calories), 0,
  );

  return (
    <div className="bg-white rounded-lg border border-slate-200 p-4 space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="font-semibold text-slate-700 text-sm">Macro Targets</h3>
        <div className="flex items-center gap-2">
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
          {!editing && (
            <button onClick={startEditing} className="text-xs text-blue-500 hover:text-blue-700">
              Edit
            </button>
          )}
        </div>
      </div>

      {editing ? (
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label className="text-sm font-medium text-orange-600">Calories (kcal)</label>
            <input
              type="number"
              value={draft.calories}
              onChange={(e) => setDraft({ ...draft, calories: Math.max(0, Number(e.target.value)) })}
              min={0}
              className="w-24 px-2 py-1 border border-slate-300 rounded text-sm text-right focus:outline-none focus:ring-1 focus:ring-blue-500"
            />
          </div>

          {MACRO_FIELDS.map(({ key, label, color }) => {
            const displayValue = mode === 'grams'
              ? draft[key]
              : gramsToPercent(draft[key], key, draft.calories);

            const handleChange = (val: number) => {
              if (mode === 'grams') {
                setDraft({ ...draft, [key]: Math.max(0, val) });
              } else {
                const clamped = Math.max(0, Math.min(100, val));
                setDraft({ ...draft, [key]: percentToGrams(clamped, key, draft.calories) });
              }
            };

            return (
              <div key={key} className="flex items-center justify-between">
                <label className={`text-sm font-medium ${color}`}>
                  {label} ({mode === 'grams' ? 'g' : '%'})
                </label>
                <div className="flex items-center gap-1">
                  <input
                    type="number"
                    value={displayValue}
                    onChange={(e) => handleChange(Number(e.target.value))}
                    min={0}
                    max={mode === 'percent' ? 100 : undefined}
                    className="w-24 px-2 py-1 border border-slate-300 rounded text-sm text-right focus:outline-none focus:ring-1 focus:ring-blue-500"
                  />
                  {mode === 'percent' && (
                    <span className="text-xs text-slate-400 w-12">
                      ({draft[key]}g)
                    </span>
                  )}
                </div>
              </div>
            );
          })}

          {mode === 'percent' && (
            <p className={`text-xs ${draftTotalPct === 100 ? 'text-green-600' : 'text-red-500'}`}>
              Total: {draftTotalPct}% of calories
              {draftTotalPct !== 100 && ' (must equal 100% to save)'}
            </p>
          )}

          <div className="flex justify-end gap-2">
            <button
              onClick={() => setEditing(false)}
              className="px-3 py-1.5 text-xs text-slate-600 hover:bg-slate-100 rounded"
            >
              Cancel
            </button>
            <button
              onClick={save}
              disabled={!canSave}
              className={`px-3 py-1.5 text-xs rounded font-medium transition-colors ${
                canSave
                  ? 'bg-blue-500 text-white hover:bg-blue-600'
                  : 'bg-slate-200 text-slate-400 cursor-not-allowed'
              }`}
            >
              Save
            </button>
          </div>
        </div>
      ) : (
        <div className="space-y-2">
          <div className="grid grid-cols-2 gap-2 text-sm">
            <div>
              <span className="text-slate-400 text-xs">Calories</span>
              <p className="font-semibold text-orange-600">{targets.calories} kcal</p>
            </div>
            {MACRO_FIELDS.map(({ key, label, color }) => (
              <div key={key}>
                <span className="text-slate-400 text-xs">{label}</span>
                <p className={`font-semibold ${color}`}>
                  {formatValue(key, targets[key], targets.calories)}
                </p>
              </div>
            ))}
          </div>
          {mode === 'percent' && (
            <p className={`text-xs ${totalPct === 100 ? 'text-green-600' : 'text-amber-600'}`}>
              Total: {totalPct}% of calories
            </p>
          )}
        </div>
      )}
    </div>
  );
}
