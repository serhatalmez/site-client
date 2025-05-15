// export const getPriceColor = (
//   price: number,
//   allItems: { price: number }[],
// ): string => {
//   if (!price || !allItems?.length) return "#B0C4D8";

//   const validPrices = allItems
//     .map((item) => item.price)
//     .filter((p) => typeof p === "number" && !isNaN(p));

//   if (validPrices.length === 0) return "#B0C4D8";

//   const sorted = [...validPrices].sort((a, b) => a - b);
//   const getPercentile = (percent: number) =>
//     sorted[Math.floor(sorted.length * percent)];

//   const p95 = getPercentile(0.95);
//   const p85 = getPercentile(0.85);
//   const p50 = getPercentile(0.5);
//   const p15 = getPercentile(0.15);

//   if (price >= p95) return "#CAAC05";
//   if (price >= p85) return "#B12FC1";
//   if (price >= p50) return "#4B69FE";
//   if (price >= p15) return "#4BBCFE";
//   return "#B0C4D8";
// };

// export const getPriceColorKey = (
//   price: number,
//   allItems: { price: number }[] | undefined,
// ): PRICE_COLORS => {
//   if (!price || !allItems?.length || !allItems.length)
//     return PRICE_COLORS.LIGHT_GRAY;

//   const validPrices = allItems
//     .map((item) => item.price)
//     .filter((p) => typeof p === "number" && !isNaN(p));

//   if (validPrices.length === 0) return PRICE_COLORS.LIGHT_GRAY;

//   const sorted = [...validPrices].sort((a, b) => a - b);
//   const getPercentile = (percent: number) =>
//     sorted[Math.floor(sorted.length * percent)];

//   const p95 = getPercentile(0.95);
//   const p85 = getPercentile(0.85);
//   const p50 = getPercentile(0.5);
//   const p15 = getPercentile(0.15);

//   if (price >= p95) return PRICE_COLORS.ORANGE;
//   if (price >= p85) return PRICE_COLORS.PURPLE;
//   if (price >= p50) return PRICE_COLORS.BLUE;
//   if (price >= p15) return PRICE_COLORS.GRAY;
//   return PRICE_COLORS.LIGHT_GRAY;
// };

export const getPriceColorKey = (
  price: number,
  casePrice: number,
): PRICE_COLORS => {
  if (!price || !casePrice) return PRICE_COLORS.GRAY;

  if (price >= casePrice * 10) return PRICE_COLORS.GOLD;
  if (price >= casePrice * 5.5) return PRICE_COLORS.RED;
  if (price >= casePrice * 2) return PRICE_COLORS.PINK;
  if (price >= casePrice) return PRICE_COLORS.BLUE;
  if (price >= casePrice / 2) return PRICE_COLORS.LIGHT_BLUE;
  if (price >= casePrice / 3.33) return PRICE_COLORS.GRAY;

  return PRICE_COLORS.GRAY;
};

export enum PRICE_COLORS {
  ORANGE = "ORANGE",
  PURPLE = "PURPLE",
  BLUE = "BLUE",
  GRAY = "WHITE",
  LIGHT_GRAY = "LIGHT_GRAY",

  GOLD = "GOLD",
  RED = "RED",
  PINK = "PINK",
  LIGHT_BLUE = "LIGHT_BLUE",
}
