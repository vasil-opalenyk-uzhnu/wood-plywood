export const isValidSlug = (str) => {
  if (!str || typeof str !== 'string') return null;

  const regexExp = /^[a-z0-9]+(?:-[a-z0-9]+)*$/g;
  const formatStr = str.trim().toLowerCase();

  return regexExp.test(formatStr) ? formatStr : null;
};
