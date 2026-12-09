import { useQueryCategories } from '@/entities/category';
import { useLocale } from '@/shared/lib/i18n';

export const useCategoryRadioGroup = () => {
  const locale = useLocale();
  const { data, isLoading, isRefetching, isError, error, refetch } = useQueryCategories(locale);

  return {
    data: {
      categories: data?.categories,
      error: error,
    },
    status: {
      isLoading,
      isRefetching,
      isError,
    },
    actions: {
      refetch,
    },
  };
};
