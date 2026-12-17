import { keepPreviousData, useQuery } from '@tanstack/react-query';

import { cartApi } from '../../api/cartApi.js';

export const useGetCartQuery = (locale, enabled) => {
  return useQuery({
    queryKey: ['cart', locale],
    queryFn: ({ signal }) => {
      return cartApi.getCart({ signal, locale });
    },
    enabled,
    staleTime: 1000 * 60 * 5,
    retry: true,
    placeholderData: keepPreviousData,
  });
};
