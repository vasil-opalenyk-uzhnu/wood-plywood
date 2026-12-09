import { useTranslation } from 'react-i18next';

import styles from './RegisterPage.module.scss';
import RegisterForm from '../RegisterForm/RegisterForm.jsx';

import { AuthByGoogleButton } from '@/features/auth-by-google';

function RegisterPage() {
  const { t } = useTranslation('auth');

  return (
    <>
      <RegisterForm />
      <div className={styles.deco}>
        <p>{t('login.orContinueWith')}</p>
      </div>
      <AuthByGoogleButton />
    </>
  );
}

export default RegisterPage;
