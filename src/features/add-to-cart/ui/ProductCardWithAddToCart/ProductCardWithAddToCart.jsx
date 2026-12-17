import AddToCartButton from '../AddToCartButton/AddToCartButton.jsx';

import { ProductCard } from '@/entities/product/ui';

function ProductCardWithAddToCart(props) {
  return <ProductCard {...props} action={<AddToCartButton product={props.product} />} />;
}

export default ProductCardWithAddToCart;
