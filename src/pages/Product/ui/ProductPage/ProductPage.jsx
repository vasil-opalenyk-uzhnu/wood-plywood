import styles from './ProductPage.module.scss';
import { useTranslation } from 'react-i18next';

import { useProductPage } from './useProductPage/useProductPage.js';

import ProductInfo from '../ProductInfo/ProductInfo.jsx';
import ProductInfoSkeleton from '../ProductInfo/ProductInfoSkeleton.jsx';
import ProductError from '../ProductError/ProductError.jsx';

import { ProductSpecs, ProductSpecsSkeleton } from '@/entities/product/ui';
import { Section } from '@/shared/ui/Section';

function ProductPage() {
  const { t } = useTranslation('product');
  const { data, status } = useProductPage();

  if (status.isError) {
    return (
      <main>
        <ProductError error={data.error} />
      </main>
    );
  }

  return (
    <main>
      <Section isDecorationVisible={false}>
        <div className={styles.container}>
          {status.isLoading ? (
            <>
              <ProductInfoSkeleton />
              <ProductSpecsSkeleton title={t('specifications')} />
            </>
          ) : (
            <>
              <ProductInfo product={data.product} />
              <ProductSpecs
                emptyText={t('specificationsEmpty')}
                title={t('specifications')}
                specs={data.product?.specifications}
              />
            </>
          )}
        </div>
      </Section>
    </main>
  );
}

export default ProductPage;
