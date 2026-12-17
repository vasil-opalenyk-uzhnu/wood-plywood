import { keepPreviousData, useQuery } from '@tanstack/react-query';

import { categoryApi } from '../../api/categoryApi.js';

export const useQueryCategories = (locale, enabled) => {
  return useQuery({
    queryKey: ['categories', locale],
    queryFn: () => categoryApi.list(locale),
    enabled: enabled,
    staleTime: 60 * 60 * 1000,
    retry: false,
    placeholderData: keepPreviousData,
  });
};
