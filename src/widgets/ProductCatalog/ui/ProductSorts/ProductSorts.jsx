import clsx from 'clsx';
import { useTranslation } from 'react-i18next';
import styles from './ProductSorts.module.scss';

import { SORT_OPTIONS } from '../../config/sortOptions.js';
import { SHOW_OPTIONS } from '../../config/showOptions.js';

import { Select } from '@/shared/ui/Select/index.js';

function ProductSorts({ data, status, actions }) {
  const { t } = useTranslation('shop');
  const sort = `${data.filters?.sortBy}-${data.filters?.order}`;
  const limit = data.filters?.limit;

  return (
    <div className={clsx(styles.root, 'block')}>
      <p className="p">
        {t('showing', {
          show: limit || '...',
          all: data.total || '...',
        })}
      </p>
      <div className={styles.selects}>
        <Select
          disabled={status.isLoading}
          prefix={t('sort.label')}
          value={sort}
          options={SORT_OPTIONS.map((option) => ({
            label: t(option.labelKey),
            value: option.value,
          }))}
          onChange={(value) => actions.setSort?.(value)}
        />
        <Select
          disabled={status.isLoading}
          value={limit}
          options={SHOW_OPTIONS}
          prefix={t('show')}
          onChange={(value) => actions.setLimit?.(value)}
        />
      </div>
    </div>
  );
}

export default ProductSorts;
