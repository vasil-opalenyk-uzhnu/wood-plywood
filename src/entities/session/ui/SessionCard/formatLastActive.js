import { ACTIVE_NOW_MS } from './config.js';

import { languageLocaleList } from '@/shared/config';

export const formatLastActive = (iso, t, language) => {
  const rtf = new Intl.RelativeTimeFormat(languageLocaleList[language], { numeric: 'auto' });
  const diff = Date.now() - new Date(iso).getTime();
  if (diff < ACTIVE_NOW_MS) return t('sessions.activeNow');

  const minutes = Math.round(diff / 60000);
  if (minutes < 60) return t('sessions.lastActive', { time: rtf.format(-minutes, 'minute') });

  const hours = Math.round(minutes / 60);
  if (hours < 24) return t('sessions.lastActive', { time: rtf.format(-hours, 'hour') });

  return t('sessions.lastActive', { time: rtf.format(-Math.round(hours / 24), 'day') });
};
