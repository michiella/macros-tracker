import { TargetsSummary } from '../targets/TargetsSummary.tsx';
import { MacroTargets } from '../targets/MacroTargets.tsx';
import { MacroPieChart } from './MacroPieChart.tsx';
import { MacroBarChart } from './MacroBarChart.tsx';
import { MealBreakdown } from './MealBreakdown.tsx';

export function Dashboard() {
  return (
    <div className="space-y-6">
      <h2 className="text-lg font-bold text-slate-800">Dashboard</h2>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        <TargetsSummary />
        <MacroTargets />
        <MacroPieChart />
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <MacroBarChart />
        <MealBreakdown />
      </div>
    </div>
  );
}
