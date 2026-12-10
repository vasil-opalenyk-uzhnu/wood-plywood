import { useTranslation } from 'react-i18next';

import styles from './Account.module.scss';

import clsx from 'clsx';

import { LogoutZone } from '@/features/logout';

function Account() {
  const { t } = useTranslation('profile');

  return (
    <section className={clsx(styles.root, 'block')}>
      <h2 className="h3">{t('account.title')}</h2>
      <p>{t('account.description')}</p>
      <LogoutZone />
    </section>
  );
}

export default Account;
