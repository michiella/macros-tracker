import { useState } from 'react';
import { useFoodSearch } from '../../hooks/useFoodSearch.ts';
import { SearchResults } from './SearchResults.tsx';
import type { Food } from '../../types/food.ts';

interface FoodSearchProps {
  onSelectFood: (food: Food) => void;
  placeholder?: string;
  compact?: boolean;
}

export function FoodSearch({ onSelectFood, placeholder = 'Search foods (e.g. chicken breast, rice, banana)...', compact = false }: FoodSearchProps) {
  const [query, setQuery] = useState('');
  const { results, isLoading, error } = useFoodSearch(query);

  return (
    <div className={compact ? '' : 'space-y-4'}>
      <div className="relative">
        <input
          type="text"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder={placeholder}
          className="w-full px-4 py-2.5 border border-slate-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent text-sm"
        />
        {isLoading && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2">
            <div className="w-4 h-4 border-2 border-blue-500 border-t-transparent rounded-full animate-spin" />
          </div>
        )}
      </div>

      {error && (
        <div className="text-sm text-red-600 bg-red-50 px-3 py-2 rounded-md">
          {error}
        </div>
      )}

      {results.length > 0 && (
        <SearchResults
          results={results}
          onSelect={onSelectFood}
          compact={compact}
        />
      )}

      {!isLoading && !error && query.length >= 2 && results.length === 0 && (
        <p className="text-sm text-slate-400 text-center py-4">No results found</p>
      )}
    </div>
  );
}
