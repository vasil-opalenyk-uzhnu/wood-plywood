import { createPortal } from 'react-dom';
import { useTranslation } from 'react-i18next';

import { ToastNotificationList } from '@/shared/lib/notifications';

function ToastProvider() {
  const { t } = useTranslation('common');

  return createPortal(<ToastNotificationList closeLabel={t('ui.toast.close')} />, document.body);
}

export default ToastProvider;
