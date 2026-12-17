import { useTranslation } from 'react-i18next';

import clsx from 'clsx';
import styles from './HomePage.module.scss';
import hero from '/images/hero.jpg';

import { PopularProducts } from '@/widgets/PopularProducts/index.js';
import { AboutSection } from '@/widgets/AboutSection/index.js';
import { CustomOrder } from '@/widgets/CustomOrder/index.js';

import { Button } from '@/shared/ui/Button/index.js';
import { useLocalizedRoutePath } from '@/shared/lib/routing/index.js';
import { AppRoutes, routePaths } from '@/shared/config/index.js';

function HomePage() {
  const { t } = useTranslation('home');
  const getLocalizedPath = useLocalizedRoutePath();

  return (
    <main>
      <section id="hero" className={styles.hero}>
        <div className={styles.bg}>
          <img src={hero} alt={t('hero.image')} width={1920} height={1280} loading="lazy" />
        </div>
        <p className="p p--primary">{t('hero.description')}</p>
        <h1>Wood&Plywood</h1>
        <p className={clsx(styles.text, 'p p--text')}>{t('hero.paragraph')}</p>
        <Button to={getLocalizedPath(routePaths[AppRoutes.SHOP])}>{t('hero.button')}</Button>
        <div className={styles.scroll}>
          <p className="p">{t('hero.scroll')}</p>
        </div>
      </section>
      <PopularProducts />
      <AboutSection />
      <CustomOrder />
    </main>
  );
}

export default HomePage;
