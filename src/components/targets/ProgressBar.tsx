interface ProgressBarProps {
  label: string;
  current: number;
  target: number;
  unit: string;
  color: string;
}

export function ProgressBar({ label, current, target, unit, color }: ProgressBarProps) {
  const percentage = target > 0 ? Math.min((current / target) * 100, 150) : 0;
  const displayPercentage = Math.min(percentage, 100);

  let barColor = color;
  if (percentage > 100) barColor = 'bg-red-500';
  else if (percentage > 80) barColor = color;

  return (
    <div className="space-y-1">
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-slate-600">{label}</span>
        <span className="text-slate-500">
          {Math.round(current)} / {target} {unit}
        </span>
      </div>
      <div className="h-2.5 bg-slate-100 rounded-full overflow-hidden">
        <div
          className={`h-full rounded-full transition-all duration-300 ${barColor}`}
          style={{ width: `${displayPercentage}%` }}
        />
      </div>
      {percentage > 100 && (
        <p className="text-xs text-red-500">{Math.round(percentage - 100)}% over target</p>
      )}
    </div>
  );
}
