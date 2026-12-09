import { useTranslation } from 'react-i18next';

import { useVerifyEmail } from './useVerifyEmail/useVerifyEmail.js';

import { Button } from '@/shared/ui/Button';

function VerifyEmailButton() {
  const { t } = useTranslation('auth');
  const { handleClick, isLoading } = useVerifyEmail();

  return (
    <Button size="small" onClick={handleClick} loading={isLoading}>
      {t('verifyEmail.submit')}
    </Button>
  );
}

export default VerifyEmailButton;
