import { baseQueryWithReauth } from '@/shared/api';

class CartApi {
  getCart({ signal, locale }) {
    return baseQueryWithReauth
      .get('carts', { signal, headers: { 'Accept-Language': locale } })
      .then((res) => res.data);
  }
  getCount({ signal }) {
    return baseQueryWithReauth.get('carts/items/count', { signal }).then((res) => res.data);
  }
}

export const cartApi = new CartApi();
