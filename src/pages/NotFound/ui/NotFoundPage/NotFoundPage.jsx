import { useNavigate } from 'react-router';
import { useTranslation } from 'react-i18next';

import clsx from 'clsx';
import styles from './NotFoundPage.module.scss';

import { AppRoutes, routePaths } from '@/shared/config';
import { Button } from '@/shared/ui/Button';
import { useLocalizedRoutePath } from '@/shared/lib/routing';

function NotFoundPage() {
  const { t } = useTranslation('notFound');
  const getLocalizedPath = useLocalizedRoutePath();
  const navigate = useNavigate();

  const goBack = () => {
    navigate(getLocalizedPath(routePaths[AppRoutes.HOME]));
  };

  return (
    <main>
      <section className={clsx(styles.container, 'container')}>
        <div className={styles.up}>
          <p className="p p--primary">{t('tagline')}</p>
          <h1 className={styles.title}>404</h1>
          <h2>{t('heading')}</h2>
          <p className={styles.description}>{t('description')}</p>
        </div>
        <Button onClick={goBack}>{t('button')}</Button>
      </section>
    </main>
  );
}

export default NotFoundPage;
