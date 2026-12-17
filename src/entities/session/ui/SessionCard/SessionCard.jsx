import { useTranslation } from 'react-i18next';

import styles from './SessionCard.module.scss';

import { BROWSER_ICONS, DEVICE_ICONS, FALLBACK_ICON, UNKNOWN } from './config.js';
import { formatLastActive } from './formatLastActive.js';

import { Icon } from '@/shared/ui/Icon';

const isKnown = (value) => Boolean(value) && value !== UNKNOWN;

const getTitle = ({ browser, os, device }, t) => {
  if (isKnown(browser) && isKnown(os)) return t('sessions.browserOnOs', { browser, os });
  if (isKnown(browser)) return browser;
  if (isKnown(os)) return os;
  return t('sessions.device', {
    device: t(`sessions.deviceTypes.${device?.toLowerCase()}`, { defaultValue: device }),
  });
};

const getIcon = ({ browser, device }) => {
  return BROWSER_ICONS[browser] ?? DEVICE_ICONS[device?.toLowerCase()] ?? FALLBACK_ICON;
};

function SessionCard({ session, action }) {
  const { t, i18n } = useTranslation('profile');

  return (
    <div data-cy="session-card" className={styles.root}>
      <div className={styles.icon}>
        <Icon name={getIcon(session)} width={20} height={20} />
      </div>
      <div className={styles.info}>
        <div className={styles.title}>
          <h3>{getTitle(session, t)}</h3>
          {session.isCurrent && <span className={styles.badge}>{t('sessions.thisDevice')}</span>}
        </div>
        <p>{formatLastActive(session.lastActiveAt, t, i18n.language)}</p>
      </div>
      {action}
    </div>
  );
}

export default SessionCard;
