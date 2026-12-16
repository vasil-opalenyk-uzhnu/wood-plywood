import { useCartItemDelete } from './useCartItemDelete/useCartItemDelete.js';

import { Button } from '@/shared/ui/Button';
import { Icon } from '@/shared/ui/Icon';

function CartItemDeleteButton({ productId }) {
  const {
    status: { isPending },
    actions: { deleteItem },
  } = useCartItemDelete(productId);

  return (
    <Button
      data-cy="cart-item-delete"
      size="small"
      variant="error"
      loading={isPending}
      onClick={() => deleteItem()}
    >
      <Icon name="trash" width={12} height={12} />
      Remove
    </Button>
  );
}

export default CartItemDeleteButton;
