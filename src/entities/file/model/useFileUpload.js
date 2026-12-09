import { useMutation } from '@tanstack/react-query';

import { fileApi } from '../api/fileApi.js';

import { extractApiErrorMessage } from '@/shared/lib/errors';
import { toast } from '@/shared/lib/notifications';

export const useFileUpload = () => {
  return useMutation({
    mutationFn: (file) => fileApi.upload(file),
    onError: (e) => {
      toast.error(extractApiErrorMessage(e), { id: 'file-upload-error' });
    },
  });
};
