import clsx from 'clsx';
import styles from './ProductSpecs.module.scss';

import { Skeleton } from '@/shared/ui/Skeleton';

function ProductSpecsSkeleton({ title, className }) {
  return (
    <div className={clsx(styles.root, className, 'block')}>
      <div className={styles.row}>
        <h3 className="h3">{title}</h3>
      </div>

      <dl>
        {Array.from({ length: 2 }).map((_, index) => (
          <div key={`Skeleton-${index}`} className={styles.row}>
            <Skeleton height={20} />
          </div>
        ))}
      </dl>
    </div>
  );
}

export default ProductSpecsSkeleton;
