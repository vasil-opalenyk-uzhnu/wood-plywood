import clsx from 'clsx';

import styles from './ProductInfo.module.scss';

import { AddToCartButtonWithCounter } from '@/features/add-to-cart';

import { ProductGallery, ProductPrice, StockBadge } from '@/entities/product/ui';

import { Rating } from '@/shared/ui/Rating';

function ProductInfo({ product }) {
  return (
    <div className={clsx(styles.container, 'block')}>
      <ProductGallery images={product?.images} />
      <div className={styles.content}>
        <div className={styles.up}>
          <h2>{product?.title}</h2>
          <div className={styles.row}>
            <StockBadge quantity={product?.stock} variant="transparent" />
            <Rating value={product?.ratingAverage} count={product?.reviewsCount} readOnly />
          </div>
          <ProductPrice price={product?.price} size="large" />
        </div>
        <hr className="line" />
        <p className="p">{product?.description}</p>
        <AddToCartButtonWithCounter product={product} />
      </div>
    </div>
  );
}

export default ProductInfo;
