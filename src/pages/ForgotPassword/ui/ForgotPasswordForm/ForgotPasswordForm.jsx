import { useTranslation } from 'react-i18next';

import styles from './ForgotPasswordForm.module.scss';
import clsx from 'clsx';

import { useForgotPasswordForm } from './useForgotPasswordForm/useForgotPasswordForm.js';

import { Input } from '@/shared/ui/Input';
import { Button } from '@/shared/ui/Button';
import { useFieldError } from '@/shared/lib/i18n';

function ForgotPasswordForm() {
  const { t } = useTranslation(['auth', 'common']);
  const fieldError = useFieldError();
  const { errors, isPending, isSuccess, register, handleSubmit } = useForgotPasswordForm();

  return (
    <>
      {!isSuccess ? (
        <form className={clsx(styles.root, 'block')} onSubmit={handleSubmit}>
          <h3>{t('forgotPassword.title')}</h3>
          <p className="p">{t('forgotPassword.description')}</p>
          <Input
            label={t('common:labels.email')}
            required
            placeholder={t('common:placeholders.email')}
            {...register('email')}
            error={fieldError(errors.email)}
          />
          <Button size="small" type="submit" fullWidth loading={isPending}>
            {t('forgotPassword.submit')}
          </Button>
        </form>
      ) : (
        <div>{t('forgotPassword.checkMailbox')}</div>
      )}
    </>
  );
}

export default ForgotPasswordForm;
