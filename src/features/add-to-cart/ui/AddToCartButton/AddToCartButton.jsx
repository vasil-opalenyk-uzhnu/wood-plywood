import { useAddToCart } from './useAddToCart/useAddToCart.js';

import { Button } from '@/shared/ui/Button/index.js';

function AddToCartButton({ product, className }) {
  const {
    data: { pendingCount, existingQuantity },
    status: { isLoading },
    actions: { addToCart, t },
  } = useAddToCart(product);

  const isOutOfStock = product.stock <= 0;
  const totalInCart = existingQuantity + pendingCount;
  const isMaxReached = totalInCart >= product.stock;

  const disabled = isOutOfStock || isMaxReached;

  const addItem = () => {
    if (disabled) return;
    addToCart(1);
  };

  const buttonText = isOutOfStock
    ? t('buttonText.out')
    : isMaxReached
      ? t('buttonText.max')
      : t('buttonText.base');

  return (
    <Button
      data-cy="add-to-cart"
      disabled={disabled}
      loading={isLoading}
      className={className}
      onClick={addItem}
      size="small"
    >
      {buttonText}
    </Button>
  );
}

export default AddToCartButton;
