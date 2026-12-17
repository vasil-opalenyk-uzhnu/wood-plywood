import { baseQueryWithReauth } from '@/shared/api';

class AddToCartApi {
  add(payload) {
    return baseQueryWithReauth.post('carts/items', payload).then((res) => res.data);
  }
}

export const addToCartApi = new AddToCartApi();
