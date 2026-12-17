import clsx from 'clsx';
import { useTranslation } from 'react-i18next';

import styles from './PageLoader.module.scss';

import { AnimationIcon } from '@/shared/ui/Icon';

function PageLoader({ fullscreen = false }) {
  const { t } = useTranslation('common');

  return (
    <div
      className={clsx(styles.root, {
        [styles.fullscreen]: fullscreen,
      })}
    >
      <AnimationIcon name="loader" size={32} />
      <h3 className={styles.title}>{t('loading')}</h3>
    </div>
  );
}

export default PageLoader;
