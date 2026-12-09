import { useTranslation } from 'react-i18next';

import clsx from 'clsx';
import styles from './RatingSummary.module.scss';
import ProgressBar from './ProgressBar.jsx';
import { RATING_LEVELS } from './config.js';

import { Rating } from '@/shared/ui/Rating';

function RatingSummary(props) {
  const { average, total, distribution, className } = props;

  const { t } = useTranslation('product');

  if (total === 0) {
    return (
      <div className={clsx(styles.root, className, 'block')}>
        <p className={styles.empty}>{t('reviews.empty')}</p>
      </div>
    );
  }

  const largest = Math.max(1, ...RATING_LEVELS.map((level) => distribution[level] ?? 0));

  return (
    <div className={clsx(styles.root, className, 'block')}>
      <div className={styles.header}>
        <p className="h2" aria-hidden="true">
          {average}
        </p>
        <Rating value={average} readOnly isText={false} />
        <p className="p" aria-hidden="true">
          {total === 1
            ? t('reviews.count_one', { count: total })
            : t('reviews.count_other', { count: total })}
        </p>
        <span className="visible-hidden">
          {total === 1
            ? t('reviews.summary_one', { count: total, average })
            : t('reviews.summary_other', { count: total, average })}
        </span>
      </div>

      <hr className={styles.line} />

      <ul className={styles.list}>
        {RATING_LEVELS.map((level) => {
          const count = distribution[level] ?? 0;

          return (
            <li key={level} className={styles.row}>
              <span className="p" aria-hidden="true">
                {level}
              </span>
              <ProgressBar value={count} max={largest} />
              <span className="p" aria-hidden="true">
                {count}
              </span>
              <span className="visible-hidden">
                {level === 1
                  ? t('reviews.level_one', { level, count })
                  : t('reviews.level_other', { level, count })}
              </span>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export default RatingSummary;
