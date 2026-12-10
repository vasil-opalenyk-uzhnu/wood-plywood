import { useTranslation } from 'react-i18next';

import styles from './LoginPage.module.scss';
import LoginForm from '../LoginForm/LoginForm.jsx';

import { AuthByGoogleButton } from '@/features/auth-by-google';

function LoginPage() {
  const { t } = useTranslation('auth');

  return (
    <>
      <LoginForm />
      <div className={styles.deco}>
        <p>{t('login.orContinueWith')}</p>
      </div>
      <AuthByGoogleButton />
    </>
  );
}

export default LoginPage;
