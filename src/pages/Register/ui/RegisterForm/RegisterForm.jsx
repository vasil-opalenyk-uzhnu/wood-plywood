import { useTranslation } from 'react-i18next';
import { Link } from 'react-router';
import styles from './RegisterForm.module.scss';

import { useRegisterForm } from './useRegisterForm/useRegisterForm.js';

import { Input, InputPassword } from '@/shared/ui/Input';
import { Button } from '@/shared/ui/Button';
import { AppRoutes, routePaths } from '@/shared/config';
import { useFieldError } from '@/shared/lib/i18n';
import { useLocalizedRoutePath } from '@/shared/lib/routing';

function RegisterForm() {
  const { t } = useTranslation(['auth', 'common']);
  const getLocalizedPath = useLocalizedRoutePath();
  const fieldError = useFieldError();
  const { errors, isPending, register, handleSubmit } = useRegisterForm();

  return (
    <form className={styles.root} onSubmit={handleSubmit}>
      <h3>{t('createAccount')}</h3>
      <p className="p">
        {t('register.haveAccount')}{' '}
        <Link to={getLocalizedPath(routePaths[AppRoutes.LOGIN])} className="link">
          {t('register.logIn')}
        </Link>
      </p>
      <Input
        label={t('common:labels.firstName')}
        required
        data-cy="register-name"
        placeholder={t('common:placeholders.firstName')}
        {...register('firstName')}
        error={fieldError(errors.firstName)}
      />
      <Input
        label={t('common:labels.lastName')}
        required
        data-cy="register-surname"
        placeholder={t('common:placeholders.lastName')}
        {...register('lastName')}
        error={fieldError(errors.lastName)}
      />
      <Input
        label={t('common:labels.email')}
        required
        data-cy="register-email"
        placeholder={t('common:placeholders.email')}
        {...register('email')}
        error={fieldError(errors.email)}
      />
      <InputPassword
        label={t('common:labels.password')}
        required
        data-cy="register-password"
        placeholder={t('common:placeholders.password')}
        {...register('password')}
        error={fieldError(errors.password)}
      />
      <Link to={getLocalizedPath(routePaths[AppRoutes.FORGOT_PASSWORD])}>
        {t('login.forgotPassword')}
      </Link>
      <Button data-cy="register-submit" size="small" type="submit" fullWidth loading={isPending}>
        {t('register.submit')}
      </Button>
    </form>
  );
}

export default RegisterForm;
