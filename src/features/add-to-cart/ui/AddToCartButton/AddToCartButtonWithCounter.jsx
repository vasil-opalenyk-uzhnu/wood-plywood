import { useState } from 'react';
import { useAddToCart } from '@/features/add-to-cart/ui/AddToCartButton/useAddToCart/useAddToCart.js';
import styles from '@/features/add-to-cart/ui/AddToCartButton/AddToCartButton.module.scss';
import { Counter } from '@/shared/ui/Counter/index.js';
import { Button } from '@/shared/ui/Button/index.js';

function AddToCartButtonWithCounter({ product, className }) {
  const {
    data: { pendingCount, existingQuantity },
    status: { isLoading },
    actions: { addToCart, t },
  } = useAddToCart(product);

  const [count, setCount] = useState(1);

  const isOutOfStock = product.stock <= 0;
  const totalInCart = existingQuantity + pendingCount;
  const availableToAdd = Math.max(product.stock - totalInCart, 0);
  const isMaxReached = !isOutOfStock && availableToAdd === 0;

  const disabled = isOutOfStock || isMaxReached;

  const safeCount = availableToAdd === 0 ? 1 : Math.min(count, availableToAdd);

  const handleAddItem = () => {
    if (disabled || safeCount <= 0) return;
    addToCart(safeCount);
    setCount(1);
  };

  const buttonText = isOutOfStock
    ? t('buttonText.out')
    : isMaxReached
      ? t('buttonText.max')
      : t('buttonText.base');

  return (
    <div className={`${styles.root} ${className ?? ''}`}>
      <Counter
        min={1}
        max={availableToAdd}
        value={safeCount}
        onChange={setCount}
        disabled={disabled}
        label="ProductSection count"
      />
      <Button
        onClick={handleAddItem}
        disabled={disabled}
        loading={isLoading}
        size="small"
        fullWidth
      >
        {buttonText}
      </Button>
    </div>
  );
}

export default AddToCartButtonWithCounter;
