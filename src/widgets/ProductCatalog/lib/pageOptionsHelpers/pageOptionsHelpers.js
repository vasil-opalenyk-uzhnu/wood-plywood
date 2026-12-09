export const parsePage = (pageValue) => {
  const pageNum = pageValue ? parseInt(pageValue, 10) : undefined;

  return pageValue && !isNaN(pageNum) ? pageNum : undefined;
};
