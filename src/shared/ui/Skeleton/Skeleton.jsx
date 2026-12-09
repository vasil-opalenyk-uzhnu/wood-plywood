import styles from './Skeleton.module.scss';
import {
  DEFAULT_IS_ABSOLUTE,
  DEFAULT_SKELETON_HEIGHT,
  DEFAULT_SKELETON_RADIUS,
  DEFAULT_SKELETON_WIDTH,
} from './config.js';
import clsx from 'clsx';

function Skeleton(props) {
  const {
    className,
    isAbsolute = DEFAULT_IS_ABSOLUTE,
    width = DEFAULT_SKELETON_WIDTH,
    height = DEFAULT_SKELETON_HEIGHT,
    radius = DEFAULT_SKELETON_RADIUS,
  } = props;
  return (
    <span
      className={clsx(styles.root, className, {
        [styles.absolute]: isAbsolute,
      })}
      style={{ width, height, borderRadius: radius }}
      aria-hidden="true"
    />
  );
}

export default Skeleton;
