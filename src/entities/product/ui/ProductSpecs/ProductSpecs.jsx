import clsx from 'clsx';
import styles from './ProductSpecs.module.scss';

function ProductSpecs({ specs, title, emptyText, className }) {
  let Content = (
    <div className={styles.row}>
      <dt className="p">{emptyText}</dt>
    </div>
  );

  if (specs && specs.length > 0) {
    Content = (
      <>
        {specs.map((spec) => (
          <div key={spec.value} className={styles.row}>
            <dt className="p">{spec.label}</dt>
            <dd className="p">{spec.value}</dd>
          </div>
        ))}
      </>
    );
  }

  return (
    <div className={clsx(styles.root, className, 'block')}>
      <div className={styles.row}>
        <h3 className="h3">{title}</h3>
      </div>

      <dl>{Content}</dl>
    </div>
  );
}

export default ProductSpecs;
