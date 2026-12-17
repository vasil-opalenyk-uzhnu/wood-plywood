import { useTranslation } from 'react-i18next';

export const useFieldError = () => {
  const { t } = useTranslation('errors');

  return (fieldError) => (fieldError?.message ? t(fieldError.message) : undefined);
};
