import { useTranslation } from 'react-i18next';

import styles from './LogoutZone.module.scss';

import LogoutButton from '../LogoutButton/LogoutButton.jsx';

function LogoutZone() {
  const { t } = useTranslation('auth');

  return (
    <section className={styles.root}>
      <div className={styles.info}>
        <h2 className={styles.title}>{t('logout.title')}</h2>
        <p className={styles.description}>{t('logout.description')}</p>
      </div>
      <LogoutButton />
    </section>
  );
}

export default LogoutZone;
