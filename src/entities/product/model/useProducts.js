import { useQuery, keepPreviousData } from '@tanstack/react-query';

import { productApi } from '../api/productApi.js';

export const useProducts = (filters, locale, enabled) => {
  return useQuery({
    queryKey: ['products', filters, locale],
    queryFn: ({ queryKey, signal }) => {
      const [, currentFilters] = queryKey;
      return productApi.list(currentFilters, { signal, locale });
    },
    enabled,
    staleTime: 1000 * 60 * 5,
    retry: false,
    placeholderData: keepPreviousData,
  });
};
