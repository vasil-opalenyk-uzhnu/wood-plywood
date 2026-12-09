import { baseQueryWithReauth } from '@/shared/api';

class CartPageApi {
  update(id, payload) {
    return baseQueryWithReauth.patch(`carts/items/${id}`, payload).then((res) => res.data);
  }
  deleteOne(id) {
    return baseQueryWithReauth.delete(`carts/items/${id}`).then((res) => res.data);
  }
  clear() {
    return baseQueryWithReauth.delete('carts').then((res) => res.data);
  }
}

export const cartPageApi = new CartPageApi();
