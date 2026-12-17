import { useTranslation } from 'react-i18next';

import clsx from 'clsx';
import { useSwiper } from 'swiper/react';

import styles from './ProductGallery.module.scss';

import { Icon } from '@/shared/ui/icon';

function GalleryControls(props) {
  const { images, activeIndex } = props;

  const swiper = useSwiper();
  const { t } = useTranslation('product');

  return (
    <>
      <button
        type="button"
        className={clsx(styles.navigation, styles.previous)}
        onClick={() => swiper.slidePrev()}
        aria-label={t('previousImage')}
      >
        <Icon name="down" rotate={90} width={20} height={20} />
      </button>

      <button
        type="button"
        className={clsx(styles.navigation, styles.next)}
        onClick={() => swiper.slideNext()}
        aria-label={t('nextImage')}
      >
        <Icon name="down" rotate={-90} width={20} height={20} />
      </button>

      <div className={styles.pagination}>
        {images.map((image, index) => {
          const isActive = index === activeIndex;

          return (
            <button
              key={image.id}
              type="button"
              className={clsx(styles.bullet, {
                [styles.active]: isActive,
              })}
              onClick={() => swiper.slideToLoop(index)}
              aria-label={t('showImage', {
                index: index + 1,
                total: images.length,
              })}
              aria-current={isActive ? 'true' : undefined}
            />
          );
        })}
      </div>

      <span className={styles.counter}>
        {activeIndex + 1} / {images.length}
      </span>
    </>
  );
}

export default GalleryControls;
