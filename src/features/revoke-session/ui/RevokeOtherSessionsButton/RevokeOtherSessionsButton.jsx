import { useTranslation } from 'react-i18next';

import { Button } from '@/shared/ui/Button';
import { useRevokeOtherSessions } from './useRevokeOtherSessions/useRevokeOtherSessions.js';

function RevokeOtherSessionsButton() {
  const { t } = useTranslation('profile');
  const { mutate, isPending } = useRevokeOtherSessions();

  const handleClick = () => {
    mutate();
  };

  return (
    <Button variant="secondary" size="small" loading={isPending} onClick={handleClick}>
      {t('sessions.signOutOthers')}
    </Button>
  );
}

export default RevokeOtherSessionsButton;
