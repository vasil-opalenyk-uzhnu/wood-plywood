import { baseQuery } from '@/shared/api';

class ProductApi {
  list(filters, { signal, locale }) {
    return baseQuery
      .get('products', {
        params: {
          ...filters,
          category: filters.category?.join(','),
        },
        signal,
        headers: {
          'Accept-Language': locale,
        },
      })
      .then((res) => res.data);
  }
  one(slug, { signal, locale }) {
    return baseQuery
      .get(`products/${slug}`, {
        signal,
        headers: {
          'Accept-Language': locale,
        },
      })
      .then((res) => res.data);
  }
}

export const productApi = new ProductApi();
