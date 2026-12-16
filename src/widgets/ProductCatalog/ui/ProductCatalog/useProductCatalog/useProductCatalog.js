import { useCallback, useMemo } from 'react';
import { useSearchParams } from 'react-router';

import { parseFilters } from '@/widgets/ProductCatalog/lib/parseFilters/parseFilters.js';
import { serializeFilters } from '@/widgets/ProductCatalog/lib/serializeFilters/serializeFilters.js';
import { parseSortValue } from '@/widgets/ProductCatalog/lib/sortOptionsHelpers/sortOptionsHelpers.js';
import {
  isValidLimit,
  parseLimitValue,
} from '@/widgets/ProductCatalog/lib/limitOptionsHelpers/limitOptionsHelpers.js';
import { parsePriceRange } from '@/widgets/ProductCatalog/lib/parsePriceRange/parsePriceRange.js';

import { DEFAULT_LIMIT, DEFAULT_SORT_BY, DEFAULT_SORT_ORDER } from '../../../config/defaults.js';

import { useProducts } from '@/entities/product';
import { useLocale } from '@/shared/lib/i18n';
import { parsePage } from '@/widgets/ProductCatalog/lib/pageOptionsHelpers/pageOptionsHelpers.js';

export const useProductCatalog = () => {
  const locale = useLocale();
  const [searchParams, setSearchParams] = useSearchParams();

  const filters = useMemo(() => parseFilters(searchParams), [searchParams]);

  const { data, isLoading, isFetching, isRefetching, isError, error, refetch } = useProducts(
    filters,
    locale,
  );

  const update = useCallback(
    (patch) => {
      setSearchParams(
        (prev) => {
          const current = parseFilters(prev);
          const changes = typeof patch === 'function' ? patch(current) : patch;
          const next = { ...current, ...changes };

          if (!('page' in changes)) next.page = 1;
          return serializeFilters(next, prev);
        },
        { replace: true },
      );
    },
    [setSearchParams],
  );

  const setSearch = useCallback(
    (value) => {
      const search = value?.trim()?.toLowerCase();

      update({ search });
    },
    [update],
  );
  const toggleCategory = useCallback(
    (slug) => {
      update((current) => ({
        category: current.category.includes(slug)
          ? current.category.filter((c) => c !== slug)
          : [...current.category, slug],
      }));
    },
    [update],
  );
  const setPriceRange = useCallback(
    (values) => {
      const priceRange = parsePriceRange(values[0], values[1]);

      if (priceRange) {
        update({ minPrice: priceRange.minPrice, maxPrice: priceRange.maxPrice });
      }
    },
    [update],
  );
  const setSort = useCallback(
    (value) => {
      const { sortBy, order } = parseSortValue(value);

      update({ sortBy, order });
    },
    [update],
  );
  const setLimit = useCallback(
    (value) => {
      const limit = parseLimitValue(value);

      if (isValidLimit(limit)) {
        update({ limit: limit });
      }
    },
    [update],
  );
  const setPage = useCallback(
    (value) => {
      const page = parsePage(value);

      if (page) {
        update({ page });
      }
    },
    [update],
  );
  const resetFilters = useCallback(() => {
    update({
      search: null,
      category: [],
      minPrice: undefined,
      maxPrice: undefined,
      sortBy: DEFAULT_SORT_BY,
      order: DEFAULT_SORT_ORDER,
      limit: DEFAULT_LIMIT,
    });
  }, [update]);

  return {
    data: {
      filters,
      products: data?.items,
      total: data?.total,
      totalPages: data?.totalPages,
      facets: data?.facets,
      error,
    },
    status: {
      isLoading,
      isFetching,
      isRefetching,
      isError,
    },
    actions: {
      refetch,
      setSearch,
      setPriceRange,
      setSort,
      setLimit,
      toggleCategory,
      setPage,
      resetFilters,
    },
  };
};
