import { useParams } from 'react-router';

import { isValidSlug } from '../../../lib/productPageHelpers/productPageHelpers.js';

import { useProduct } from '@/entities/product';
import { useLocale } from '@/shared/lib/i18n';

export const useProductPage = () => {
  const params = useParams();
  const locale = useLocale();
  const validSlug = isValidSlug(params.slug);

  const { data, isFetching, isLoading, isError, error } = useProduct(
    validSlug,
    locale,
    Boolean(validSlug),
  );

  return {
    data: {
      product: data?.product,
      error,
    },
    status: {
      isParamsSlug: Boolean(validSlug),
      isEmpty: !data?.product?.slug || !params.slug,
      isLoading: isLoading,
      isFetching: isFetching,
      isError: isError,
    },
  };
};
