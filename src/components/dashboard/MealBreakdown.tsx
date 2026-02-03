import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import { useCurrentPlan } from '../../store/mealStore.ts';

const COLORS = {
  breakfast: '#f97316',
  lunch: '#3b82f6',
  dinner: '#8b5cf6',
  snacks: '#22c55e',
};

export function MealBreakdown() {
  const plan = useCurrentPlan();

  const data = [
    {
      name: 'Calories',
      Breakfast: Math.round(plan.meals.breakfast.subtotal.calories),
      Lunch: Math.round(plan.meals.lunch.subtotal.calories),
      Dinner: Math.round(plan.meals.dinner.subtotal.calories),
      Snacks: Math.round(plan.meals.snacks.subtotal.calories),
    },
    {
      name: 'Protein (g)',
      Breakfast: Math.round(plan.meals.breakfast.subtotal.protein),
      Lunch: Math.round(plan.meals.lunch.subtotal.protein),
      Dinner: Math.round(plan.meals.dinner.subtotal.protein),
      Snacks: Math.round(plan.meals.snacks.subtotal.protein),
    },
    {
      name: 'Fat (g)',
      Breakfast: Math.round(plan.meals.breakfast.subtotal.totalFat),
      Lunch: Math.round(plan.meals.lunch.subtotal.totalFat),
      Dinner: Math.round(plan.meals.dinner.subtotal.totalFat),
      Snacks: Math.round(plan.meals.snacks.subtotal.totalFat),
    },
    {
      name: 'Carbs (g)',
      Breakfast: Math.round(plan.meals.breakfast.subtotal.carbohydrates),
      Lunch: Math.round(plan.meals.lunch.subtotal.carbohydrates),
      Dinner: Math.round(plan.meals.dinner.subtotal.carbohydrates),
      Snacks: Math.round(plan.meals.snacks.subtotal.carbohydrates),
    },
  ];

  const hasData = plan.dailyTotal.calories > 0;

  if (!hasData) {
    return (
      <div className="bg-white rounded-lg border border-slate-200 p-4">
        <h3 className="font-semibold text-slate-700 text-sm mb-3">Meal Breakdown</h3>
        <p className="text-sm text-slate-400 text-center py-8">Add foods to see per-meal breakdown</p>
      </div>
    );
  }

  return (
    <div className="bg-white rounded-lg border border-slate-200 p-4">
      <h3 className="font-semibold text-slate-700 text-sm mb-3">Meal Breakdown</h3>
      <ResponsiveContainer width="100%" height={220}>
        <BarChart data={data}>
          <CartesianGrid strokeDasharray="3 3" stroke="#f1f5f9" />
          <XAxis dataKey="name" tick={{ fontSize: 11 }} />
          <YAxis tick={{ fontSize: 11 }} />
          <Tooltip />
          <Legend wrapperStyle={{ fontSize: 12 }} />
          <Bar dataKey="Breakfast" stackId="a" fill={COLORS.breakfast} />
          <Bar dataKey="Lunch" stackId="a" fill={COLORS.lunch} />
          <Bar dataKey="Dinner" stackId="a" fill={COLORS.dinner} />
          <Bar dataKey="Snacks" stackId="a" fill={COLORS.snacks} radius={[2, 2, 0, 0]} />
        </BarChart>
      </ResponsiveContainer>
    </div>
  );
}
