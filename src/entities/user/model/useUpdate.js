import { useMutation, useQueryClient } from '@tanstack/react-query';

import { userApi } from '../api/userApi.js';
import { extractApiErrorMessage } from '@/shared/lib/errors';
import { toast } from '@/shared/lib/notifications';

export const useUpdate = () => {
  const queryClient = useQueryClient();

  return useMutation({
    mutationFn: (payload) => userApi.update(payload),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['user'] });
    },
    onError: (e) => {
      toast.error(extractApiErrorMessage(e), { id: 'user-update-error' });
    },
  });
};
