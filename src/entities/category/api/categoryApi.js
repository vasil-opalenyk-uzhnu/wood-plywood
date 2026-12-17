import { baseQuery } from '@/shared/api';

class CategoryApi {
  list(locale) {
    return baseQuery
      .get('categories', { headers: { 'Accept-Language': locale } })
      .then((res) => res.data);
  }
}

export const categoryApi = new CategoryApi();
