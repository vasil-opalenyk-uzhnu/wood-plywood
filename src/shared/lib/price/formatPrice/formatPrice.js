export const formatPrice = (amount, locale) => {
  const formattedNumber = new Intl.NumberFormat(locale, {
    style: 'decimal',
    minimumFractionDigits: 0, // або 2, якщо завжди потрібні копійки
    maximumFractionDigits: 2,
  }).format(amount);

  return `${formattedNumber} ₴`;
};
