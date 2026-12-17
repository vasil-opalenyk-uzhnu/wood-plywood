import styles from './CartRow.module.scss';

import clsx from 'clsx';

import { formatPrice } from '@/shared/lib/price';
import { useLocale } from '@/shared/lib/i18n';
import { Icon } from '@/shared/ui/Icon';

function CartRow(props) {
  const { cartItem, className, actionCount, actionDelete } = props;
  const locale = useLocale();

  const { title, image, price, subtotal } = cartItem;

  return (
    <article data-cy="cart-item" className={clsx(styles.root, className, 'block')}>
      <div className={styles.image}>
        {image?.url ? (
          <img src={image?.url} alt="" width={80} height={80} loading="lazy" />
        ) : (
          <div className={styles.empty}>
            <Icon name="camera-off" width={32} height={32} />
          </div>
        )}
      </div>
      <div className={styles.body}>
        <div className={styles.left}>
          <h3>{title}</h3>
          <p>{formatPrice(price, locale)}</p>
          {actionCount && actionCount}
        </div>
        <div className={styles.right}>
          <h3>{formatPrice(subtotal, locale)}</h3>
          {actionDelete && actionDelete}
        </div>
      </div>
    </article>
  );
}

export default CartRow;
