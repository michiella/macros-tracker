import type { USDASearchResponse } from '../types/usda.ts';

const BASE_URL = 'https://api.nal.usda.gov/fdc/v1';

function getApiKey(): string {
  return import.meta.env.VITE_USDA_API_KEY || 'DEMO_KEY';
}

export async function searchFoods(
  query: string,
  options?: {
    dataType?: string[];
    pageSize?: number;
    pageNumber?: number;
  },
  signal?: AbortSignal,
): Promise<USDASearchResponse> {
  const params = new URLSearchParams({
    api_key: getApiKey(),
    query,
    pageSize: String(options?.pageSize ?? 25),
    pageNumber: String(options?.pageNumber ?? 1),
  });

  if (options?.dataType?.length) {
    options.dataType.forEach(dt => params.append('dataType', dt));
  }

  const response = await fetch(`${BASE_URL}/foods/search?${params}`, { signal });
  if (!response.ok) {
    throw new Error(`USDA API error: ${response.status} ${response.statusText}`);
  }
  return response.json();
}
