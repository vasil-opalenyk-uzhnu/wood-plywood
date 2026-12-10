import styles from './Basket.module.scss';

import { HashLink } from 'react-router-hash-link';

import { useGetCartCount } from '@/entities/cart';
import { useIsAuthenticated } from '@/entities/session';

import { Icon } from '@/shared/ui/Icon';
import { Skeleton } from '@/shared/ui/Skeleton';
import { useLocalizedRoutePath } from '@/shared/lib/routing';
import { AppRoutes, routePaths } from '@/shared/config';

function Basket() {
  const isAuthenticated = useIsAuthenticated();
  const getLocalizedRoutePath = useLocalizedRoutePath();
  const { data, isLoading } = useGetCartCount(isAuthenticated);

  return (
    <HashLink className={styles.root} to={getLocalizedRoutePath(routePaths[AppRoutes.CART])}>
      {isLoading ? (
        <Skeleton className={styles.count} width={10} height={10} />
      ) : data?.count ? (
        <span className={styles.count}>{data?.count}</span>
      ) : null}
      <Icon name="shopping-cart" width={24} height={24} />
    </HashLink>
  );
}

export default Basket;
