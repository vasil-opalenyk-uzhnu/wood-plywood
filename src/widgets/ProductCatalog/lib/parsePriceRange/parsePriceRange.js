export const parsePriceRange = (minPrice, maxPrice) => {
  const minNum = minPrice ? parseFloat(minPrice) : undefined;
  const maxNum = maxPrice ? parseFloat(maxPrice) : undefined;

  const validMin = minNum && !isNaN(minNum) ? minNum : undefined;
  const validMax = maxNum && !isNaN(maxNum) ? maxNum : undefined;

  if (validMin !== undefined && validMax !== undefined && validMin > validMax) {
    return null;
  }

  return { minPrice: validMin, maxPrice: validMax };
};
