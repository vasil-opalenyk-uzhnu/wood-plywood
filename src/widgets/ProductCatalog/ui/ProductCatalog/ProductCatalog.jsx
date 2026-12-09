import { useTranslation } from 'react-i18next';

import styles from './ProductCatalog.module.scss';

import { useProductCatalog } from './useProductCatalog/useProductCatalog.js';

import ProductFilters from '../ProductFilters/ProductFilters.jsx';
import ProductSorts from '../ProductSorts/ProductSorts.jsx';
import ProductList from '../ProductList/ProductList.jsx';

import { Section } from '@/shared/ui/Section';

function ProductCatalog() {
  const { data, status, actions } = useProductCatalog();
  const { t } = useTranslation('shop');

  return (
    <Section title={t('title')} id="shop" description={t('description')}>
      <div className={styles.root}>
        <ProductFilters className={styles.aside} data={data} status={status} actions={actions} />
        <ProductSorts data={data} status={status} actions={actions} />
        <ProductList
          products={data.products}
          page={data.filters?.page}
          totalPages={data.totalPages}
          isLoading={status.isLoading}
          isFetching={status.isFetching}
          isError={status.isError}
          error={data.error}
          limit={data.filters?.limit}
          refetch={actions.refetch}
          setPage={actions.setPage}
          resetFilters={actions.resetFilters}
        />
      </div>
    </Section>
  );
}

export default ProductCatalog;
