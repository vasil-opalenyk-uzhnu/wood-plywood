import { useForm } from 'react-hook-form';
import { useTranslation } from 'react-i18next';

import { useMutation } from '@tanstack/react-query';
import { zodResolver } from '@hookform/resolvers/zod';

import { registerFormSchema } from './registerFormSchema.js';
import { registerApi } from '../../../api/registerApi.js';

import { extractApiErrorMessage } from '@/shared/lib/errors';
import { toast } from '@/shared/lib/notifications';

export const useRegisterForm = () => {
  const { t } = useTranslation('auth');
  const { mutate, isPending } = useMutation({
    mutationFn: registerApi.register,
    onSuccess: () => {
      toast.success(t('register.success'), { id: 'register-success' });
      toast.success(t('register.checkEmail'), {
        id: 'register-info',
      });
      reset();
    },
    onError: (e) => {
      toast.error(extractApiErrorMessage(e), { id: 'register-error' });
    },
  });

  const { register, control, handleSubmit, reset, formState } = useForm({
    resolver: zodResolver(registerFormSchema),
    defaultValues: {
      firstName: '',
      lastName: '',
      email: '',
      password: '',
    },
    mode: 'onChange',
  });
  const { errors } = formState;

  const submitRegister = async (data) => {
    await mutate({ ...data });
  };

  return {
    control,
    errors,
    isPending,
    register,
    handleSubmit: handleSubmit(submitRegister),
  };
};
