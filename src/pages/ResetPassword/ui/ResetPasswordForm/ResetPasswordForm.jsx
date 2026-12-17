import { useTranslation } from 'react-i18next';

import styles from './ResetPasswordForm.module.scss';
import clsx from 'clsx';

import { useResetPasswordForm } from './useResetPasswordForm/useResetPasswordForm.js';

import { InputPassword } from '@/shared/ui/Input';
import { Button } from '@/shared/ui/Button';
import { useFieldError } from '@/shared/lib/i18n';

function ResetPasswordForm() {
  const { t } = useTranslation(['auth', 'common']);
  const fieldError = useFieldError();
  const { errors, isPending, register, handleSubmit } = useResetPasswordForm();

  return (
    <form className={clsx(styles.root, 'block')} onSubmit={handleSubmit}>
      <h3>{t('resetPassword.title')}</h3>
      <p>{t('resetPassword.description')}</p>
      <InputPassword
        label={t('resetPassword.password')}
        required
        placeholder={t('common:placeholders.password')}
        {...register('password')}
        error={fieldError(errors.password)}
      />
      <InputPassword
        label={t('resetPassword.confirmPassword')}
        required
        placeholder={t('common:placeholders.password')}
        {...register('confirmPassword')}
        error={fieldError(errors.confirmPassword)}
      />
      <Button size="small" type="submit" loading={isPending}>
        {t('resetPassword.submit')}
      </Button>
    </form>
  );
}

export default ResetPasswordForm;
