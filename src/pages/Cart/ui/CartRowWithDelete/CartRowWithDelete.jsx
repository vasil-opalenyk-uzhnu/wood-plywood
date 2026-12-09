import CartItemDeleteButton from '../CartItemDeleteButton/CartItemDeleteButton.jsx';

import { CartRow } from '@/entities/cart';

function CartRowWithDelete(props) {
  return (
    <CartRow
      {...props}
      actionDelete={<CartItemDeleteButton productId={props?.cartItem?.productId} />}
    />
  );
}

export default CartRowWithDelete;
