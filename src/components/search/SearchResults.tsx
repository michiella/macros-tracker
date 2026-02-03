import type { Food } from '../../types/food.ts';
import { FoodDetailCard } from './FoodDetailCard.tsx';

interface SearchResultsProps {
  results: Food[];
  onSelect: (food: Food) => void;
  compact?: boolean;
}

export function SearchResults({ results, onSelect, compact = false }: SearchResultsProps) {
  return (
    <div className={`space-y-2 ${compact ? 'max-h-64' : 'max-h-96'} overflow-y-auto`}>
      {results.map((food) => (
        <FoodDetailCard
          key={food.fdcId}
          food={food}
          onSelect={() => onSelect(food)}
          compact={compact}
        />
      ))}
    </div>
  );
}
