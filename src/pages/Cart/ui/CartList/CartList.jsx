import styles from './CartList.module.scss';

import clsx from 'clsx';
import { useTranslation } from 'react-i18next';

import CartRowWithDelete from '../CartRowWithDelete/CartRowWithDelete.jsx';

import { CartRowSkeleton } from '@/entities/cart';

import { Button } from '@/shared/ui/Button';
import { useLocalizedRoutePath } from '@/shared/lib/routing';
import { AppRoutes, routePaths } from '@/shared/config/index.js';

function CartList({ items, isLoading }) {
  const { t } = useTranslation('cart');
  const getLocalizedRoutePath = useLocalizedRoutePath();

  if (isLoading) {
    return (
      <ul className={styles.list}>
        {Array.from({ length: 3 }).map((_, i) => (
          <li key={`Skeleton-${i}`}>
            <CartRowSkeleton />
          </li>
        ))}
      </ul>
    );
  }

  if (!items || items.length === 0) {
    return (
      <div className={clsx(styles.empty, 'block')}>
        <h2>{t('list.emptyTitle')}</h2>
        <Button size="small" to={getLocalizedRoutePath(`${routePaths[AppRoutes.SHOP]}/#shop`)}>
          {t('list.emptyButton')}
        </Button>
      </div>
    );
  }

  return (
    <ul className={styles.list}>
      {items.map((item) => (
        <li key={item.slug}>
          <CartRowWithDelete cartItem={item} />
        </li>
      ))}
    </ul>
  );
}

export default CartList;
