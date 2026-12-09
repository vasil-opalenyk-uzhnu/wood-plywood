import { keepPreviousData, useQuery } from '@tanstack/react-query';

import { cartApi } from '../../api/cartApi.js';

export const useGetCartCount = (enabled) => {
  return useQuery({
    queryKey: ['cartCount'],
    queryFn: ({ signal }) => {
      return cartApi.getCount({ signal });
    },
    enabled,
    staleTime: 1000 * 60 * 5,
    retry: true,
    placeholderData: keepPreviousData,
  });
};
