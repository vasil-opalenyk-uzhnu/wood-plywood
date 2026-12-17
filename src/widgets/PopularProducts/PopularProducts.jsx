import { useTranslation } from 'react-i18next';

import styles from './PopularProduct.module.scss';

import { ProductCardWithAddToCart } from '@/features/add-to-cart';

import { ProductCardSkeleton } from '@/entities/product/ui';
import { useProducts } from '@/entities/product';

import { Section } from '@/shared/ui/Section';
import { Button } from '@/shared/ui/Button';
import { useLocalizedRoutePath } from '@/shared/lib/routing';
import { AppRoutes, routePaths } from '@/shared/config';
import { useLocale } from '@/shared/lib/i18n';

function PopularProducts() {
  const { t } = useTranslation('home');
  const locale = useLocale();
  const { data, isLoading } = useProducts({ sortBy: 'popularity', order: 'asc', limit: 4 }, locale);
  const getLocalizedPath = useLocalizedRoutePath();

  return (
    <Section
      isDecorationVisible={false}
      bodyClassName={styles.body}
      description={t('products.description')}
      title={t('products.title')}
      side="left"
    >
      <ul className={styles.list}>
        {isLoading
          ? Array.from({ length: 4 }).map((_, i) => (
              <li key={`Skeleton-${i}`}>
                <ProductCardSkeleton />
              </li>
            ))
          : data?.items?.map((product) => (
              <li key={product.id}>
                <ProductCardWithAddToCart product={product} />
              </li>
            ))}
      </ul>
      <Button to={getLocalizedPath(`${routePaths[AppRoutes.SHOP]}/#shop`)} variant="secondary">
        {t('products.button')}
      </Button>
    </Section>
  );
}

export default PopularProducts;
