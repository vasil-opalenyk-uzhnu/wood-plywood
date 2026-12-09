import { useTranslation } from 'react-i18next';

import clsx from 'clsx';
import styles from './ProductPrice.module.scss';
import { DEFAULT_PRICE_IS_BADGE_VISIBLE, DEFAULT_PRICE_SIZE } from './config.js';

import { useLocale } from '@/shared/lib/i18n';
import { formatPrice } from '@/shared/lib/price';

function ProductPrice(props) {
  const {
    price,
    oldPrice,
    discount,
    className,
    size = DEFAULT_PRICE_SIZE, //small, medium, large
    showBadge = DEFAULT_PRICE_IS_BADGE_VISIBLE,
  } = props;

  const { t } = useTranslation('product');
  const locale = useLocale();

  if (!price) return null;

  const hasDiscount = oldPrice && oldPrice > price;
  const percent = discount ?? (hasDiscount ? Math.round((1 - price / oldPrice) * 100) : 0);

  return (
    <div className={clsx(styles.root, className, styles[size])}>
      <span className={styles.current}>
        <span className="visible-hidden">{t('price.current')}: </span>
        {formatPrice(price, locale)}
      </span>

      {hasDiscount && (
        <s className={styles.old}>
          <span className="visible-hidden">{t('price.original')}: </span>
          {formatPrice(oldPrice, locale)}
        </s>
      )}

      {hasDiscount && showBadge && percent > 0 && (
        <span className={styles.badge}>
          <span className="visible-hidden">{t('price.discount')}: </span>-{percent}%
        </span>
      )}
    </div>
  );
}

export default ProductPrice;
