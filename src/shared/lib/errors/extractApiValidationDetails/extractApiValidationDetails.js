import axios from 'axios';

import { i18n } from '@/shared/config';

export const extractApiValidationDetails = (error) => {
  if (!axios.isAxiosError(error)) {
    return undefined;
  }

  const details = error.response?.data?.error?.details;
  if (!Array.isArray(details) || details.length === 0) {
    return undefined;
  }

  return details.reduce((acc, item) => {
    if (item.field && item.message) {
      const key = `errors.${item.message}`;
      const translated = i18n.t(key);
      acc[item.field] = translated !== key ? translated : item.message;
    }
    return acc;
  }, {});
};
