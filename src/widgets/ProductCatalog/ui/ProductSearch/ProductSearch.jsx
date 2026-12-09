import { useEffect, useState } from 'react';

import { useDebounce } from '@/shared/lib/async';
import { InputSearch } from '@/shared/ui/Input';

function ProductSearch({ label, placeholder, data, status, onFinalChange }) {
  const externalSearch = data.filters?.search ?? '';

  const [draft, setDraft] = useState(null);

  const isDraftActive = draft !== null && draft.baseSearch === externalSearch;
  const currentValue = isDraftActive ? draft.value : externalSearch;

  const debouncedValue = useDebounce(currentValue, 500);

  useEffect(() => {
    if (isDraftActive && debouncedValue !== externalSearch) {
      onFinalChange?.(debouncedValue || undefined);
    }
  }, [debouncedValue, externalSearch, isDraftActive, onFinalChange]);

  return (
    <InputSearch
      label={label}
      isLabelVisible={false}
      placeholder={placeholder}
      disabled={status.isLoading}
      value={currentValue}
      onChange={(newSearch) => setDraft({ value: newSearch, baseSearch: externalSearch })}
    />
  );
}

export default ProductSearch;
