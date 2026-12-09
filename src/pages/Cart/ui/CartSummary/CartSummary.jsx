import styles from './CartSummary.module.scss';

import clsx from 'clsx';
import { useTranslation } from 'react-i18next';

import CartSummaryList from './CartSummaryList.jsx';

import { formatPrice } from '@/shared/lib/price';
import { Button } from '@/shared/ui/Button';
import { Skeleton } from '@/shared/ui/Skeleton';

function CartSummary({ items, total, isLoading }) {
  const { t } = useTranslation('cart');

  const onClick = () => {
    alert(t('summary.future'));
  };

  return (
    <aside className={clsx(styles.root, 'block')}>
      <h3>{t('summary.title')}</h3>
      <hr className="line" />
      <CartSummaryList items={items} isLoading={isLoading} />
      <hr className="line" />
      {isLoading ? (
        <Skeleton height={24} />
      ) : (
        <div className={styles.row}>
          <h3>{t('summary.total')}</h3>
          <p className="p p--primary">{formatPrice(total)}</p>
        </div>
      )}
      <Button disabled={!items || items.length === 0} onClick={onClick} size="small">
        {t('summary.button')}
      </Button>
    </aside>
  );
}

export default CartSummary;
