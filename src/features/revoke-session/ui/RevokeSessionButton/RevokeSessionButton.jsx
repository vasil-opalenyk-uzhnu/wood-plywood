import { useTranslation } from 'react-i18next';

import { useRevokeSession } from './useRevokeSession/useRevokeSession.js';

import { Button } from '@/shared/ui/Button';

function RevokeSessionButton({ session }) {
  const { t } = useTranslation('common');
  const { mutate, isPending } = useRevokeSession(session);

  const handleClick = () => {
    mutate();
  };

  return (
    <Button variant="secondary" size="small" loading={isPending} onClick={handleClick}>
      {t('actions.signOut')}
    </Button>
  );
}

export default RevokeSessionButton;
