import { useTranslation } from 'react-i18next';

import { useLogout } from './useLogout/useLogout.js';

import { Button } from '@/shared/ui/Button';

function LogoutButton() {
  const { t } = useTranslation('common');
  const { logout, isLoading } = useLogout();

  return (
    <Button
      data-cy="logout-button"
      variant="error"
      size="small"
      loading={isLoading}
      onClick={logout}
    >
      {t('actions.signOut')}
    </Button>
  );
}

export default LogoutButton;
