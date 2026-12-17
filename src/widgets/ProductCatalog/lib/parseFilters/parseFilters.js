import {
  DEFAULT_LIMIT,
  DEFAULT_SORT_BY,
  DEFAULT_SORT_ORDER,
  URL_PARAMS,
} from '@/widgets/ProductCatalog/config/defaults.js';

import { parsePriceRange } from '@/widgets/ProductCatalog/lib/parsePriceRange/parsePriceRange.js';
import { parsePage } from '@/widgets/ProductCatalog/lib/pageOptionsHelpers/pageOptionsHelpers.js';
import {
  isValidLimit,
  parseLimitValue,
} from '@/widgets/ProductCatalog/lib/limitOptionsHelpers/limitOptionsHelpers.js';
import {
  isValidOrder,
  isValidSortBy,
} from '@/widgets/ProductCatalog/lib/sortOptionsHelpers/sortOptionsHelpers.js';

export const parseFilters = (searchParams) => {
  const parsed = {};

  const search = searchParams.get(URL_PARAMS.SEARCH);

  if (search) {
    parsed.search = search;
  } else {
    parsed.search = null;
  }

  const category = searchParams.get(URL_PARAMS.CATEGORIES);

  if (category) {
    parsed.category = category.split(',');
  } else {
    parsed.category = [];
  }

  const minPrice = searchParams.get(URL_PARAMS.MIN_PRICE);
  const maxPrice = searchParams.get(URL_PARAMS.MAX_PRICE);

  if (minPrice || maxPrice) {
    const priceRange = parsePriceRange(minPrice, maxPrice);

    if (priceRange === null) {
      parsed.minPrice = undefined;
      parsed.maxPrice = undefined;
    } else {
      parsed.minPrice = priceRange.minPrice;
      parsed.maxPrice = priceRange.maxPrice;
    }
  } else {
    parsed.minPrice = undefined;
    parsed.maxPrice = undefined;
  }

  const sortBy = searchParams.get(URL_PARAMS.SORT_BY);

  if (sortBy) {
    const isValid = isValidSortBy(sortBy);

    if (!isValid) {
      parsed.sortBy = DEFAULT_SORT_BY;
    } else {
      parsed.sortBy = sortBy;
    }
  } else {
    parsed.sortBy = DEFAULT_SORT_BY;
  }

  const order = searchParams.get(URL_PARAMS.ORDER);

  if (order) {
    const isValid = isValidOrder(order);

    if (!isValid) {
      parsed.order = DEFAULT_SORT_ORDER;
    } else {
      parsed.order = order;
    }
  } else {
    parsed.order = DEFAULT_SORT_ORDER;
  }

  const limit = searchParams.get(URL_PARAMS.LIMIT);

  if (limit) {
    const parseLimit = parseLimitValue(limit);

    if (!parseLimit || !isValidLimit(parseLimit)) {
      parsed.limit = DEFAULT_LIMIT;
    } else {
      parsed.limit = parseLimit;
    }
  } else {
    parsed.limit = DEFAULT_LIMIT;
  }

  const page = searchParams.get(URL_PARAMS.PAGE);

  if (page) {
    const parsedPage = parsePage(page);

    if (!parsedPage) {
      parsed.page = 1;
    } else {
      parsed.page = parsedPage;
    }
  } else {
    parsed.page = 1;
  }

  return parsed;
};
