import { useTranslation } from 'react-i18next';

import styles from './UserSummary.module.scss';
import clsx from 'clsx';

import { Avatar } from '@/shared/ui/Avatar';

function UserSummary({ user, actions, uploading }) {
  const { t } = useTranslation('profile');
  const name = `${user.firstName} ${user.lastName}`;

  return (
    <div className={clsx(styles.root, 'block')}>
      <Avatar src={user?.profilePicture?.url} name={name} uploading={uploading} size="large" />
      <p className="h2">{name}</p>
      <p>{user.email}</p>
      <div className={styles.badges}>
        <span className={styles.badge}>
          <span>{t(`summary.providers.${user.provider}`, { defaultValue: user.provider })}</span>
        </span>
        <span
          className={clsx(styles.badge, {
            [styles.success]: user.status === 'active',
            [styles.error]: user.status !== 'active',
          })}
        >
          <span>{user.status === 'active' ? t('summary.verified') : t('summary.notVerified')}</span>
        </span>
      </div>
      {actions}
      <p>{t('summary.hint')}</p>
    </div>
  );
}

export default UserSummary;
