import axios from 'axios';

import { i18n } from '@/shared/config';
import { extractApiErrorCode } from '@/shared/lib/errors';

const extractTranslatedCodeMessage = (code) => {
  const translationKeys = [`errors:${code}`, `auth:errors:${code}`];

  for (const key of translationKeys) {
    if (i18n.exists(key)) {
      return i18n.t(key);
    }
  }

  return undefined;
};

export const extractApiErrorMessage = (error) => {
  const errorCode = extractApiErrorCode(error);
  if (errorCode) {
    const translated = extractTranslatedCodeMessage(errorCode);
    if (translated) {
      return translated;
    }
  }

  if (axios.isAxiosError(error)) {
    const responseData = error.response?.data;

    if (responseData && typeof responseData === 'object') {
      const serverMessage = responseData.error?.message ?? responseData.message;

      if (typeof serverMessage === 'string' && serverMessage) {
        return extractTranslatedCodeMessage(serverMessage) ?? serverMessage;
      }
    }

    if (error.code === 'ERR_NETWORK') {
      return extractTranslatedCodeMessage('networkError') ?? error.message;
    }

    if (error.message) {
      return error.message;
    }
  }

  if (error instanceof Error && error.message) {
    return error.message;
  }

  return i18n.t('errors:unknownError');
};
