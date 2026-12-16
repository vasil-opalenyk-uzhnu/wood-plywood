import { Link } from 'react-router';
import { useTranslation } from 'react-i18next';

import styles from './LoginForm.module.scss';

import { useLoginForm } from './useLoginForm/useLoginForm.js';

import { Input, InputPassword } from '@/shared/ui/Input';
import { Button } from '@/shared/ui/Button';
import { AppRoutes, routePaths } from '@/shared/config';
import { useFieldError } from '@/shared/lib/i18n';
import { useLocalizedRoutePath } from '@/shared/lib/routing';

function LoginForm() {
  const { t } = useTranslation(['auth', 'common']);
  const getLocalizedPath = useLocalizedRoutePath();
  const fieldError = useFieldError();
  const { errors, isPending, register, handleSubmit } = useLoginForm();

  return (
    <form className={styles.root} onSubmit={handleSubmit}>
      <h3>{t('login.title')}</h3>
      <p className="p">
        {t('login.newHere')}{' '}
        <Link to={getLocalizedPath(routePaths[AppRoutes.REGISTER])} className="link">
          {t('createAccount')}
        </Link>
      </p>
      <Input
        label={t('common:labels.email')}
        required
        data-cy="login-email"
        placeholder={t('common:placeholders.email')}
        {...register('email')}
        error={fieldError(errors.email)}
      />
      <InputPassword
        label={t('common:labels.password')}
        required
        data-cy="login-password"
        placeholder={t('common:placeholders.password')}
        {...register('password')}
        error={fieldError(errors.password)}
      />
      <Link to={getLocalizedPath(routePaths[AppRoutes.FORGOT_PASSWORD])}>
        {t('login.forgotPassword')}
      </Link>
      <Button data-cy="login-submit" size="small" type="submit" fullWidth loading={isPending}>
        {t('login.submit')}
      </Button>
    </form>
  );
}

export default LoginForm;
