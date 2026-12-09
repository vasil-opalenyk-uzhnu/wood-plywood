import styles from './CartSummary.module.scss';

import { useTranslation } from 'react-i18next';

import { Skeleton } from '@/shared/ui/Skeleton';
import { formatPrice } from '@/shared/lib/price';
import { useLocale } from '@/shared/lib/i18n';

function CartSummaryList({ items, isLoading }) {
  const { t } = useTranslation('cart');
  const locale = useLocale();

  if (isLoading) {
    return (
      <ul className={styles.list}>
        {Array.from({ length: 3 }).map((_, i) => (
          <li key={`Skeleton-${i}`}>
            <Skeleton height={20} />
          </li>
        ))}
      </ul>
    );
  }

  if (!items || items.length === 0) {
    return <p>{t('summary.empty')}</p>;
  }

  return (
    <ul className={styles.list}>
      {items.map(({ slug, title, quantity, subtotal }) => {
        const isMoreThenOne = quantity > 1;
        const titleFormated = `${title}${isMoreThenOne ? ` * ${quantity}` : ''}`;

        return (
          <li key={slug}>
            <div className={styles.row}>
              <p>{titleFormated}</p>
              <p className="h3">{formatPrice(subtotal, locale)}</p>
            </div>
          </li>
        );
      })}
    </ul>
  );
}

export default CartSummaryList;
