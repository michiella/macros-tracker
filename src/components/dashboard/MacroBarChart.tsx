import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useDailyTotal } from '../../store/mealStore.ts';
import { useTargetStore } from '../../store/targetStore.ts';

export function MacroBarChart() {
  const dailyTotal = useDailyTotal();
  const targets = useTargetStore(s => s.targets);

  const data = [
    { name: 'Calories', actual: Math.round(dailyTotal.calories), target: targets.calories, unit: 'kcal' },
    { name: 'Protein', actual: Math.round(dailyTotal.protein), target: targets.protein, unit: 'g' },
    { name: 'Fat', actual: Math.round(dailyTotal.totalFat), target: targets.totalFat, unit: 'g' },
    { name: 'Carbs', actual: Math.round(dailyTotal.carbohydrates), target: targets.carbohydrates, unit: 'g' },
  ];

  return (
    <div className="bg-white rounded-lg border border-slate-200 p-4">
      <h3 className="font-semibold text-slate-700 text-sm mb-3">Target vs Actual</h3>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data} barGap={2}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
          <XAxis dataKey="name" tick={{ fontSize: 12 }} />
          <YAxis tick={{ fontSize: 11 }} />
          <Tooltip />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          <Bar dataKey="target" fill="#cbd5e1" name="Target" radius={[2, 2, 0, 0]} />
          <Bar dataKey="actual" fill="#3b82f6" name="Actual" radius={[2, 2, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
