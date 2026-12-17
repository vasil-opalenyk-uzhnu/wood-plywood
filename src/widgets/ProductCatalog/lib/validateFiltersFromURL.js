import { URL_PARAMS } from '../config/defaults.js';

export const validateFiltersFromURL = (searchParams, facets) => {
  const categories = searchParams.get(URL_PARAMS.CATEGORIES)?.split(',').filter(Boolean) || [];

  const availableCategories = facets?.categories?.map((c) => c.slug) || [];

  return {
    validCategories: categories.filter((category) => availableCategories.includes(category)),
  };
};
