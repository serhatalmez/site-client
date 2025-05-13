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
  allItems: { price: number }[] | undefined,
): PRICE_COLORS => {
  if (!price || !allItems?.length) return PRICE_COLORS.GRAY;

  const validPrices = allItems
    .map((item) => item.price)
    .filter((p) => typeof p === "number" && !isNaN(p));

  if (!validPrices.length) return PRICE_COLORS.GRAY;

  const sorted = [...validPrices].sort((a, b) => a - b);

  let low = 0;
  let high = sorted.length - 1;
  let index = sorted.length;

  while (low <= high) {
    const mid = (low + high) >> 1;
    if (sorted[mid] >= price) {
      index = mid;
      high = mid - 1;
    } else {
      low = mid + 1;
    }
  }

  const percentile = index / sorted.length;

  if (percentile >= 0.97) return PRICE_COLORS.GOLD;
  if (percentile >= 0.9) return PRICE_COLORS.RED;
  if (percentile >= 0.71) return PRICE_COLORS.PINK;
  if (percentile >= 0.5) return PRICE_COLORS.PURPLE;
  if (percentile >= 0.255) return PRICE_COLORS.BLUE;
  if (percentile >= 0.1) return PRICE_COLORS.LIGHT_BLUE;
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
