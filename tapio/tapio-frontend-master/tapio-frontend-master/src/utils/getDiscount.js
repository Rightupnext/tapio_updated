export const getDiscountPercent = (mrp, sellingPrice) => {
  if (!mrp || !sellingPrice || mrp <= sellingPrice) return null;
  return Math.round(((mrp - sellingPrice) / mrp) * 100);
};
