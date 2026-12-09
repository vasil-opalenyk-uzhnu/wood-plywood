import styles from './ProductCard.module.scss';

import { Skeleton } from '@/shared/ui/Skeleton';

function ProductCardSkeleton() {
  return (
    <div className={styles.root}>
      <div className={styles.image}>
        <Skeleton isAbsolute width={268} height={280} />
      </div>
      <div className={styles.body}>
        <div className={styles.up}>
          <Skeleton height={20} />
          <Skeleton height={22} />
          <Skeleton height={20} />
        </div>
        <hr className={styles.line} />
        <Skeleton height={27} />
      </div>
    </div>
  );
}

export default ProductCardSkeleton;
