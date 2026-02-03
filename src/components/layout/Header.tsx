import { useDailyTotal } from '../../store/mealStore.ts';
import { useTargetStore } from '../../store/targetStore.ts';

export type View = 'dashboard' | 'meals' | 'search';

interface HeaderProps {
  currentView: View;
  onNavigate: (view: View) => void;
}

const NAV_ITEMS: { view: View; label: string }[] = [
  { view: 'dashboard', label: 'Dashboard' },
  { view: 'meals', label: 'Meal Planner' },
  { view: 'search', label: 'Food Search' },
];

export function Header({ currentView, onNavigate }: HeaderProps) {
  const dailyTotal = useDailyTotal();
  const targets = useTargetStore(s => s.targets);

  return (
    <header className="bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-6">
          <h1 className="text-xl font-bold text-slate-800">Macro Tracker</h1>
          <nav className="flex gap-1">
            {NAV_ITEMS.map(({ view, label }) => (
              <button
                key={view}
                onClick={() => onNavigate(view)}
                className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                  currentView === view
                    ? 'bg-blue-100 text-blue-700'
                    : 'text-slate-600 hover:bg-slate-100'
                }`}
              >
                {label}
              </button>
            ))}
          </nav>
        </div>
        <div className="text-sm text-slate-500">
          <span className="font-semibold text-slate-700">{Math.round(dailyTotal.calories)}</span>
          {' / '}
          {targets.calories} kcal
        </div>
      </div>
    </header>
  );
}
