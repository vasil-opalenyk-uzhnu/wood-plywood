import { VALID_LIMIT_VALUES } from '@/widgets/ProductCatalog/config/showOptions.js';

export const parseLimitValue = (showValue) => {
  const showNum = showValue ? parseFloat(showValue) : undefined;

  return showNum && !isNaN(showNum) ? showNum : undefined;
};

export const isValidLimit = (value) => {
  return value !== null && VALID_LIMIT_VALUES.includes(value);
};
