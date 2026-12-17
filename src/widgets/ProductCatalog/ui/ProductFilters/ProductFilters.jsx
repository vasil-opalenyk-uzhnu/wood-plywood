import { useTranslation } from 'react-i18next';

import clsx from 'clsx';
import styles from './ProductFilters.module.scss';

import ProductSearch from '../ProductSearch/ProductSearch.jsx';
import CategoryRadioGroup from '../CategoryRadioGroup/CategoryRadioGroup.jsx';
import ProductPriceRange from '../ProductPriceRange/ProductPriceRange.jsx';

function ProductFilters({ className, data = {}, status = {}, actions = {} }) {
  const { t } = useTranslation('shop');

  return (
    <aside className={clsx(styles.root, 'block', className)}>
      <h3 className={styles.title}>{t('filters.title')}</h3>
      <ProductSearch
        label={t('filters.searchLabel')}
        placeholder={t('filters.searchPlaceholder')}
        data={data}
        status={status}
        onFinalChange={actions.setSearch}
      />
      <hr className="line" />
      <div className={styles.row}>
        <p className="p p--secondary">{t('filters.category')}</p>
        <CategoryRadioGroup values={data.filters?.category} onToggle={actions.toggleCategory} />
      </div>
      <hr className="line" />
      <div className={styles.row}>
        <p className="p p--secondary">{t('filters.price')}</p>
        <ProductPriceRange
          facetMinCents={data.facets?.price?.min}
          facetMaxCents={data.facets?.price?.max}
          urlPriceRange={[data.filters?.minPrice, data.filters?.maxPrice]}
          isLoading={status.isLoading}
          onPriceChange={actions.setPriceRange}
        />
      </div>
    </aside>
  );
}

export default ProductFilters;
