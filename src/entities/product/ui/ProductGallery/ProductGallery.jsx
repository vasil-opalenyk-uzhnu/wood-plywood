import { useState } from 'react';

import clsx from 'clsx';
import { Swiper, SwiperSlide } from 'swiper/react';

import 'swiper/css';

import styles from './ProductGallery.module.scss';

import GalleryControls from './GalleryControls.jsx';

import { Icon } from '@/shared/ui/icon';

function ProductGallery(props) {
  const { images = [], title, className, defaultIndex = 0, ...rest } = props;

  const hasImages = images.length > 0;
  const hasMultipleImages = images.length > 1;

  const initialIndex = Math.min(Math.max(defaultIndex, 0), images.length - 1);

  const [activeIndex, setActiveIndex] = useState(initialIndex);

  const renderImage = (image, index = 0) => (
    <img
      className={styles.photo}
      src={image.url}
      alt={image.alt || title || ''}
      loading={index === initialIndex ? 'eager' : 'lazy'}
      fetchPriority={index === initialIndex ? 'high' : 'auto'}
    />
  );

  return (
    <div className={clsx(styles.root, className)} {...rest}>
      <div className={styles.main}>
        {!hasImages && (
          <div className={styles.empty}>
            <Icon name="camera-off" width={64} height={64} />
          </div>
        )}

        {hasImages && !hasMultipleImages && renderImage(images[0])}

        {hasMultipleImages && (
          <Swiper
            className={styles.swiper}
            initialSlide={initialIndex}
            loop
            onSlideChange={(swiper) => {
              setActiveIndex(swiper.realIndex);
            }}
          >
            {images.map((image, index) => (
              <SwiperSlide key={image.id}>{renderImage(image, index)}</SwiperSlide>
            ))}

            <GalleryControls images={images} activeIndex={activeIndex} />
          </Swiper>
        )}
      </div>
    </div>
  );
}

export default ProductGallery;
