import { PieChart, Pie, Cell, ResponsiveContainer, Legend, Tooltip } from 'recharts';
import { useDailyTotal } from '../../store/mealStore.ts';

const COLORS = ['#3b82f6', '#eab308', '#22c55e'];

export function MacroPieChart() {
  const dailyTotal = useDailyTotal();

  const proteinCals = dailyTotal.protein * 4;
  const fatCals = dailyTotal.totalFat * 9;
  const carbCals = dailyTotal.carbohydrates * 4;
  const total = proteinCals + fatCals + carbCals;

  const data = [
    { name: 'Protein', value: Math.round(proteinCals), pct: total > 0 ? Math.round((proteinCals / total) * 100) : 0 },
    { name: 'Fat', value: Math.round(fatCals), pct: total > 0 ? Math.round((fatCals / total) * 100) : 0 },
    { name: 'Carbs', value: Math.round(carbCals), pct: total > 0 ? Math.round((carbCals / total) * 100) : 0 },
  ];

  if (total === 0) {
    return (
      <div className="bg-white rounded-lg border border-slate-200 p-4">
        <h3 className="font-semibold text-slate-700 text-sm mb-3">Calorie Breakdown</h3>
        <p className="text-sm text-slate-400 text-center py-8">Add foods to see calorie breakdown</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg border border-slate-200 p-4">
      <h3 className="font-semibold text-slate-700 text-sm mb-3">Calorie Breakdown</h3>
      <ResponsiveContainer width="100%" height={220}>
        <PieChart>
          <Pie
            data={data}
            cx="50%"
            cy="50%"
            innerRadius={50}
            outerRadius={80}
            paddingAngle={2}
            dataKey="value"
          >
            {data.map((_entry, index) => (
              <Cell key={index} fill={COLORS[index]} />
            ))}
          </Pie>
          <Tooltip
            formatter={(value) => [`${value} kcal`]}
          />
          <Legend
            formatter={(value) => {
              const item = data.find(d => d.name === value);
              return `${value} ${item?.pct ?? 0}%`;
            }}
          />
        </PieChart>
      </ResponsiveContainer>
    </div>
  );
}
