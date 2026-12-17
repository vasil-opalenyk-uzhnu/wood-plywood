import { useTranslation } from 'react-i18next';
import styles from './ProductList.module.scss';

import CatalogErrorLoading from '../CatalogErrorLoading/CatalogErrorLoading.jsx';

import { ProductCardWithAddToCart } from '@/features/add-to-cart';

import { ProductCardSkeleton } from '@/entities/product/ui';

import { Button } from '@/shared/ui/Button';
import { Pagination } from '@/shared/ui/Pagination';

function ProductList(props) {
  const { t } = useTranslation('shop');
  const {
    products,
    page,
    totalPages,
    isLoading,
    isFetching,
    isError,
    error,
    limit,
    refetch,
    resetFilters,
    setPage,
  } = props;

  if (isLoading && !products?.length) {
    return (
      <ul className={styles.list}>
        {Array.from({ length: limit }, (_, i) => (
          <li key={`skeleton-${i}`}>
            <ProductCardSkeleton />
          </li>
        ))}
      </ul>
    );
  }

  if (isError) {
    return (
      <CatalogErrorLoading
        title={t('errors.productTitle')}
        buttonText={t('errors.button')}
        isLoading={isFetching}
        refetch={refetch}
        error={error}
      />
    );
  }

  if (!products || products.length === 0) {
    return (
      <div className={styles.empty}>
        <h3>{t('errors.emptyProducts')}</h3>
        <Button size="small" onClick={() => resetFilters()}>
          {t('reset')}
        </Button>
      </div>
    );
  }

  return (
    <div>
      <ul className={styles.list}>
        {products.map((product) => (
          <li key={product.id}>
            <ProductCardWithAddToCart product={product} />
          </li>
        ))}
      </ul>
      <Pagination page={page} totalPages={totalPages} onChange={setPage} disabled={isFetching} />
    </div>
  );
}

export default ProductList;
