import { useTranslation } from 'react-i18next';
import styles from './ProductError.module.scss';

import { iconsName } from '../../config/icons.js';

import { extractApiErrorCode, extractApiErrorMessage } from '@/shared/lib/errors';
import { useLocalizedRoutePath } from '@/shared/lib/routing';

import { Icon } from '@/shared/ui/Icon';
import { Button } from '@/shared/ui/Button';
import { AppRoutes, routePaths } from '@/shared/config/index.js';

function ProductError({ error = {} }) {
  const { t } = useTranslation('product');
  const getLocalizedPath = useLocalizedRoutePath();

  const isNetworkError = error.code === 'ERR_NETWORK';
  const code = isNetworkError ? 'network' : extractApiErrorCode(error);
  const message = extractApiErrorMessage(error);

  return (
    <div className={styles.root}>
      <Icon name={iconsName[code]} width={120} height={120} />
      <h2 className={styles.title}>{t('errorTitle')}</h2>
      <p>{message}</p>
      <div className={styles.buttons}>
        <Button to={getLocalizedPath(`${routePaths[AppRoutes.SHOP]}/#shop`)} size="small">
          {t('browseToShop')}
        </Button>
        <Button
          to={getLocalizedPath(`${routePaths[AppRoutes.HOME]}/#hero`)}
          size="small"
          variant="secondary"
        >
          {t('goToHome')}
        </Button>
      </div>
    </div>
  );
}

export default ProductError;
