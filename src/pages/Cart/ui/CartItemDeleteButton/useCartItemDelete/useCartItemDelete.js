import { useMutation, useQueryClient } from '@tanstack/react-query';

import { cartPageApi } from '../../../api/cartPageApi.js';

import { useLocale } from '@/shared/lib/i18n';
import { useCallback } from 'react';

export const useCartItemDelete = (productId) => {
  const locale = useLocale();
  const queryClient = useQueryClient();

  const { mutate: deleteCartItem, isPending } = useMutation({
    mutationFn: () => cartPageApi.deleteOne(productId),
    onSuccess: (data) => {
      queryClient.invalidateQueries(['cart', locale]);
      queryClient.setQueryData(['cartCount'], { count: data.totalQuantity });
    },
  });

  const deleteItem = useCallback(() => {
    deleteCartItem();
  }, [deleteCartItem]);

  return {
    status: {
      isPending,
    },
    actions: {
      deleteItem,
    },
  };
};
