import styles from './CategoryRadioGroup.module.scss';
import { useTranslation } from 'react-i18next';

import { useCategoryRadioGroup } from './useCategoryRadioGroup/useCategoryRadioGroup.js';

import CatalogErrorLoading from '../CatalogErrorLoading/CatalogErrorLoading.jsx';

import { CategoryChip } from '@/entities/category/ui';
import { Skeleton } from '@/shared/ui/Skeleton';

function CategoryRadioGroup({ values, onToggle }) {
  const { t } = useTranslation('shop');
  const { data, status, actions } = useCategoryRadioGroup();

  return (
    <>
      {status.isError ? (
        <CatalogErrorLoading
          title={t('errors.categoryTitle')}
          buttonText={t('errors.button')}
          isLoading={status.isRefetching}
          refetch={actions.refetch}
          error={data.error}
        />
      ) : (
        <ul className={styles.list}>
          {status.isLoading
            ? new Array(5).fill(0).map((_, i) => (
                <li key={i}>
                  <Skeleton width={80} height={37.5} />
                </li>
              ))
            : data?.categories.map(({ title, slug }) => (
                <li key={slug}>
                  <CategoryChip onClick={() => onToggle(slug)} selected={values.includes(slug)}>
                    {title}
                  </CategoryChip>
                </li>
              ))}
        </ul>
      )}
    </>
  );
}

export default CategoryRadioGroup;
