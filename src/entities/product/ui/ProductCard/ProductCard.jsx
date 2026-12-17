import { Link } from 'react-router';

import clsx from 'clsx';
import styles from './ProductCard.module.scss';
import { DEFAULT_PRODUCT_IS_LOADING } from './config.js';

import StockBadge from '../StockBadge/StockBadge.jsx';
import ProductPrice from '../ProductPrice/ProductPrice.jsx';

import { Rating } from '@/shared/ui/Rating';
import { Icon } from '@/shared/ui/Icon';
import { AppRoutes, routePaths } from '@/shared/config';
import { useLocalizedRoutePath } from '@/shared/lib/routing';

function ProductCard(props) {
  const { product, className, action, loading = DEFAULT_PRODUCT_IS_LOADING } = props;

  const getLocalizedRoutePath = useLocalizedRoutePath();

  const { title, category, image, price, oldPrice, stock, ratingAverage, reviewsCount } = product;

  const handleLinkClick = (e) => {
    if (loading) e.preventDefault();
  };

  return (
    <article
      className={clsx(styles.root, className, {
        [styles.loading]: loading,
      })}
      aria-busy={loading || undefined}
    >
      <div className={styles.image}>
        {image?.url ? (
          <img src={image?.url} alt="" width={268} height={280} loading="lazy" />
        ) : (
          <div className={styles.empty}>
            <Icon name="camera-off" width={64} height={64} />
          </div>
        )}
        <StockBadge className={styles.stock} quantity={stock} />
      </div>
      <div className={styles.body}>
        <div className={styles.up}>
          <p>{category}</p>
          <h3>
            <Link
              to={getLocalizedRoutePath(routePaths[AppRoutes.PRODUCT], { slug: product.slug })}
              className={styles.link}
              onClick={handleLinkClick}
              aria-disabled={loading || undefined}
              tabIndex={loading ? -1 : undefined}
            >
              {title}
            </Link>
          </h3>
          <Rating value={ratingAverage} count={reviewsCount} readOnly />
        </div>
        <hr className={styles.line} />
        <div className={styles.down}>
          <ProductPrice price={price} oldPrice={oldPrice} size="small" />
          <div className={styles.action}>{action}</div>
        </div>
      </div>
    </article>
  );
}

export default ProductCard;
