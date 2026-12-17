import styles from './CartRow.module.scss';

import clsx from 'clsx';

import { Skeleton } from '@/shared/ui/Skeleton';

function CartRowSkeleton({ className }) {
  return (
    <div className={clsx(styles.root, className, 'block')}>
      <div className={styles.image}>
        <Skeleton isAbsolute width="100%" height="100%" />
      </div>
      <div className={styles.body}>
        <div className={styles.left}>
          <Skeleton width={155} height={24} />
          <Skeleton width={50} height={24} />
        </div>
        <div className={styles.right}>
          <Skeleton width={50} height={24} />
          <Skeleton width={70} height={24} />
        </div>
      </div>
    </div>
  );
}

export default CartRowSkeleton;
