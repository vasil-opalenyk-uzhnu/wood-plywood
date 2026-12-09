import { GoogleLogin } from '@react-oauth/google';

import clsx from 'clsx';
import styles from './AuthByGoogleButton.module.scss';

import AuthByGoogleButtonSkeleton from './AuthByGoogleButtonSkeleton.jsx';
import { useAuthByGoogle } from './useAuthByGoogle/useAuthByGoogle.js';

function AuthByGoogleButton() {
  const { isReady, isPending, handleSuccess, handleError } = useAuthByGoogle();

  if (!isReady) return <AuthByGoogleButtonSkeleton />;

  return (
    <div className={clsx(styles.root, isPending && styles.pending)} aria-busy={isPending}>
      <GoogleLogin
        width="100%"
        size="large"
        text="continue_with"
        logo_alignment="center"
        onSuccess={handleSuccess}
        onError={handleError}
      />
    </div>
  );
}

export default AuthByGoogleButton;
