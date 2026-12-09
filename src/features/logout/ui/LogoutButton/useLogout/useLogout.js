import { useCallback } from 'react';
import { useNavigate } from 'react-router';
import { useTranslation } from 'react-i18next';
import { useMutation, useQueryClient } from '@tanstack/react-query';

import { logoutApi } from '../../../api/logoutApi.js';

import { extractApiErrorMessage } from '@/shared/lib/errors';
import { toast } from '@/shared/lib/notifications';
import { useSessionStore } from '@/entities/session';

import { AppRoutes, routePaths } from '@/shared/config';
import { useLocalizedRoutePath } from '@/shared/lib/routing';

export const useLogout = () => {
  const { t } = useTranslation('auth');
  const queryClient = useQueryClient();
  const navigate = useNavigate();
  const getLocalizedRoutePath = useLocalizedRoutePath();

  const { mutate, isPending } = useMutation({
    mutationFn: logoutApi.logout,
    onSuccess: () => {
      toast.success(t('logout.success'), { id: 'logout-success' });

      useSessionStore.getState().clear();
      queryClient.clear();

      navigate(getLocalizedRoutePath(routePaths[AppRoutes.LOGIN]));
    },
    onError: (e) => {
      toast.error(extractApiErrorMessage(e), { id: 'logout-error' });
    },
  });

  const logout = useCallback(async () => {
    mutate();
  }, [mutate]);

  return {
    isLoading: isPending,
    logout,
  };
};
