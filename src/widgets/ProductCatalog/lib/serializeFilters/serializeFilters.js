import {
  DEFAULT_LIMIT,
  DEFAULT_SORT_BY,
  DEFAULT_SORT_ORDER,
} from '@/widgets/ProductCatalog/config/defaults.js';

export const serializeFilters = (filters, base) => {
  const searchParams = new URLSearchParams(base);

  const set = (key, value) => {
    if (value === undefined || value === '') searchParams.delete(key);
    else searchParams.set(key, value);
  };

  set('search', filters.search || undefined);
  set('categories', filters.category?.length ? filters.category.join(',') : undefined);
  set('minPrice', filters.minPrice?.toString());
  set('maxPrice', filters.maxPrice?.toString());

  set('sortBy', filters.sortBy !== DEFAULT_SORT_BY ? filters.sortBy : undefined);
  set('order', filters.order !== DEFAULT_SORT_ORDER ? filters.order : undefined);
  set('limit', filters.limit !== DEFAULT_LIMIT ? String(filters.limit) : undefined);
  set('page', filters.page !== 1 ? String(filters.page) : undefined);

  return searchParams;
};
