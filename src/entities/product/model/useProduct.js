import { keepPreviousData, useQuery } from '@tanstack/react-query';

import { productApi } from '../api/productApi.js';

export const useProduct = (slug, locale, enabled) => {
  return useQuery({
    queryKey: ['product', slug, locale],
    queryFn: ({ queryKey, signal }) => {
      const [, currentSlug] = queryKey;
      return productApi.one(currentSlug, { signal, locale });
    },
    enabled,
    staleTime: 1000 * 60 * 5,
    retry: false,
    placeholderData: keepPreviousData,
  });
};
