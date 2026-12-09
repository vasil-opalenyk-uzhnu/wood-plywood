import { useMutation, useQueryClient } from '@tanstack/react-query';
import { useTranslation } from 'react-i18next';

import { sessionApi } from '@/entities/session';

import { extractApiErrorMessage } from '@/shared/lib/errors';
import { toast } from '@/shared/lib/notifications';

export const useRevokeSession = (session) => {
  const { t } = useTranslation('profile');
  const queryClient = useQueryClient();

  const { mutate, isPending } = useMutation({
    mutationFn: () => sessionApi.revoke(session.id),
    onSuccess: () => {
      toast.success(t('sessions.revokeSuccess'), { id: 'session-revoke-success' });
      queryClient.invalidateQueries({ queryKey: ['sessions'] });
    },
    onError: (e) => {
      toast.error(extractApiErrorMessage(e), { id: 'session-revoke-error' });
    },
  });

  return {
    mutate,
    isPending,
  };
};
