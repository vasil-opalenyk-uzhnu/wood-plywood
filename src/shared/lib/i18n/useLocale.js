import { useTranslation } from 'react-i18next';

import { languageLocaleList } from '@/shared/config';

export const useLocale = () => {
  const { i18n } = useTranslation();

  return languageLocaleList[i18n.language] ?? languageLocaleList.en;
};
