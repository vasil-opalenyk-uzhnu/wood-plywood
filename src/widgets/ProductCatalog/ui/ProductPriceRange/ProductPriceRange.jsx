import { useState } from 'react';

import { RangeSlider } from '@/shared/ui/RangeSlider';
import { Skeleton } from '@/shared/ui/Skeleton';

const clampRange = (values, min, max) => {
  if (min >= max) return [min, max];

  let [low, high] = values;

  low = Math.max(min, Math.min(low ?? min, max));
  high = Math.min(max, Math.max(high ?? max, low));

  return [low, high];
};

function ProductPriceRange(props) {
  const { facetMinCents, facetMaxCents, urlPriceRange, isLoading, onPriceChange } = props;

  const [dragValues, setDragValues] = useState(null);

  const facetMin = facetMinCents !== undefined ? Math.floor(facetMinCents / 100) : undefined;
  const facetMax = facetMaxCents !== undefined ? Math.ceil(facetMaxCents / 100) : undefined;
  const isInvalidBounds = facetMin === undefined || facetMax === undefined || facetMin >= facetMax;
  const safeMin = isInvalidBounds ? 0 : facetMin;
  const safeMax = isInvalidBounds ? 10000 : facetMax;

  const normalizedUrlValues =
    isInvalidBounds || !urlPriceRange
      ? [safeMin, safeMax]
      : clampRange(urlPriceRange, safeMin, safeMax);

  const currentValues = dragValues ?? normalizedUrlValues;

  if (isLoading && facetMin === undefined) {
    return <Skeleton height={32} />;
  }

  if (isInvalidBounds && !isLoading) {
    return <p>Ціна: {facetMin} ₴</p>;
  }

  return (
    <RangeSlider
      values={clampRange(currentValues, safeMin, safeMax)}
      disabled={isLoading}
      onChange={(newValues) => setDragValues(newValues)}
      onFinalChange={(value) => {
        const minValue = facetMin === value[0] ? undefined : value[0];
        const maxValue = facetMax === value[1] ? undefined : value[1];

        onPriceChange([minValue, maxValue]);
        setDragValues(null);
      }}
      min={facetMin}
      max={facetMax}
    />
  );
}

export default ProductPriceRange;
