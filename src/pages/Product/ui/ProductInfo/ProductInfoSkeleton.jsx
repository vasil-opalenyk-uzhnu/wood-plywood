import clsx from 'clsx';

import styles from './ProductInfo.module.scss';

import { Skeleton } from '@/shared/ui/Skeleton';

function ProductInfoSkeleton() {
  return (
    <div className={clsx(styles.container, 'block')}>
      <div className={styles.image}>
        <Skeleton isAbsolute width="100%" height="100%" />
      </div>
      <div className={styles.content}>
        <div className={styles.up}>
          <Skeleton height={48} />
          <div className={styles.row}>
            <Skeleton height={20} />
            <Skeleton height={20} />
          </div>
          <Skeleton height={48} />
        </div>
        <hr className="line" />
        <Skeleton height={80} />
      </div>
    </div>
  );
}

export default ProductInfoSkeleton;
