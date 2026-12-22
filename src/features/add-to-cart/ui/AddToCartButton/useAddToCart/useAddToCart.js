import { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router';
import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';

import { addToCartApi } from '../../../api/addToCartApi.js';

import { useIsAuthenticated } from '@/entities/session';
import { useGetCartQuery } from '@/entities/cart';

import { debounceCallback } from '@/shared/lib/async';
import { useLocalizedRoutePath } from '@/shared/lib/routing';
import { useLocale } from '@/shared/lib/i18n';
import { toast } from '@/shared/lib/notifications';
import { AppRoutes, routePaths } from '@/shared/config';

const DEBOUNCE_MS = 400;

export const useAddToCart = (product) => {
  const { t } = useTranslation('cart');
  const navigate = useNavigate();
  const getLocalizedPath = useLocalizedRoutePath();
  const queryClient = useQueryClient();

  const isAuthenticated = useIsAuthenticated();
  const locale = useLocale();

  const [pendingCount, setPendingCount] = useState(0);

  const flushDebounceRef = useRef(debounceCallback(DEBOUNCE_MS));
  const pendingQuantityRef = useRef(0);

  const { data: serverCart } = useGetCartQuery(locale, isAuthenticated);

  const existingQuantity =
    serverCart?.items?.find((item) => item.productId === product.id)?.quantity ?? 0;

  const { mutateAsync: addToCartMutation, isPending: isMutating } = useMutation({
    mutationFn: (quantityToSend) =>
      addToCartApi.add({
        productId: product.id,
        quantity: quantityToSend,
      }),
    onSuccess: (data) => {
      toast.success(t('success'));

      queryClient.setQueryData(['cart', locale], { ...data });
      queryClient.setQueryData(['cartCount'], { count: data.totalQuantity });
    },
  });

  const prevServerQuantityRef = useRef(existingQuantity);

  useEffect(() => {
    if (existingQuantity > prevServerQuantityRef.current) {
      setPendingCount(0);
    }
    prevServerQuantityRef.current = existingQuantity;
  }, [existingQuantity]);

  const flushPending = async () => {
    if (!isAuthenticated || isMutating) return;

    const quantityToSend = pendingQuantityRef.current;
    if (quantityToSend <= 0) return;

    pendingQuantityRef.current = 0;

    try {
      await addToCartMutation(quantityToSend);
    } catch {
      toast.error(t('error'));
      pendingQuantityRef.current += quantityToSend;
      setPendingCount(pendingQuantityRef.current);
    } finally {
      if (pendingQuantityRef.current > 0) {
        flushDebounceRef.current.run(() => {
          void flushPending();
        });
      }
    }
  };

  const addToCart = (quantity = 1) => {
    if (!isAuthenticated) {
      toast.info(t('info'));
      navigate(getLocalizedPath(routePaths[AppRoutes.LOGIN]));
      return;
    }

    if (quantity <= 0) return;

    const availableToAdd = Math.max(
      product.stock - existingQuantity - pendingQuantityRef.current,
      0,
    );
    const clampedQuantity = Math.min(quantity, availableToAdd);
    if (clampedQuantity <= 0) return;

    pendingQuantityRef.current += clampedQuantity;
    setPendingCount(pendingQuantityRef.current);

    flushDebounceRef.current.run(() => {
      void flushPending();
    });
  };

  useEffect(() => {
    const debounce = flushDebounceRef.current;
    return () => {
      debounce.cancel();
    };
  }, []);

  return {
    data: {
      pendingCount,
      existingQuantity,
    },
    status: {
      isLoading: isMutating,
    },
    actions: {
      addToCart,
      setPendingCount,
      t,
    },
  };
};
