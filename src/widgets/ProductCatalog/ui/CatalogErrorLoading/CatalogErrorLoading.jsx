import styles from './CatalogErrorLoading.module.scss';

import { extractApiErrorMessage } from '@/shared/lib/errors';
import { Button } from '@/shared/ui/Button';

function CatalogErrorLoading({ title, buttonText, error, isLoading, refetch }) {
  return (
    <div className={styles.root}>
      <h3>{title}</h3>
      <p>{extractApiErrorMessage(error)}</p>
      <Button size="small" loading={isLoading} onClick={() => refetch()}>
        {buttonText}
      </Button>
    </div>
  );
}

export default CatalogErrorLoading;
