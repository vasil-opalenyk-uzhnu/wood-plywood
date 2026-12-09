import {
  VALID_SORT_BY_VALUES,
  VALID_SORT_ORDER_VALUES,
} from '@/widgets/ProductCatalog/config/sortOptions.js';

export const createSortValue = (sortBy, order) => {
  return `${sortBy}-${order}`;
};

export const parseSortValue = (value) => {
  const [sortBy, order] = value.split('-');
  return { sortBy, order };
};

export const isValidSortBy = (value) => {
  return value !== null && VALID_SORT_BY_VALUES.includes(value);
};

export const isValidOrder = (value) => {
  return value !== null && VALID_SORT_ORDER_VALUES.includes(value);
};
