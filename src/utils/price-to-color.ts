export const getPriceColor = (
  price: number,
  allItems: { price: number }[],
): string | undefined => {
  if (!price || !allItems?.length) return "#B0C4D8";

  const validPrices = allItems
    .map((item) => item.price)
    .filter((p) => typeof p === "number" && !isNaN(p));

  if (validPrices.length === 0) return "#B0C4D8";

  const sorted = [...validPrices].sort((a, b) => a - b);
  const getPercentile = (percent: number) =>
    sorted[Math.floor(sorted.length * percent)];

  const p95 = getPercentile(0.95);
  const p85 = getPercentile(0.85);
  const p50 = getPercentile(0.5);
  const p15 = getPercentile(0.15);

  if (price >= p95) return "#CAAC05";
  if (price >= p85) return "#B12FC1";
  if (price >= p50) return "#4B69FE";
  if (price >= p15) return "#4BBCFE";
  return "#B0C4D8";
};

export const getPriceColorKey = (
  price: number,
  allItems: { price: number }[],
): PRICE_COLORS => {
  if (!price || !allItems?.length) return PRICE_COLORS.LIGHT_GRAY;

  const validPrices = allItems
    .map((item) => item.price)
    .filter((p) => typeof p === "number" && !isNaN(p));

  if (validPrices.length === 0) return PRICE_COLORS.LIGHT_GRAY;

  const sorted = [...validPrices].sort((a, b) => a - b);
  const getPercentile = (percent: number) =>
    sorted[Math.floor(sorted.length * percent)];

  const p95 = getPercentile(0.95);
  const p85 = getPercentile(0.85);
  const p50 = getPercentile(0.5);
  const p15 = getPercentile(0.15);

  if (price >= p95) return PRICE_COLORS.ORANGE;
  if (price >= p85) return PRICE_COLORS.PURPLE;
  if (price >= p50) return PRICE_COLORS.BLUE;
  if (price >= p15) return PRICE_COLORS.GRAY;
  return PRICE_COLORS.LIGHT_GRAY;
};

export enum PRICE_COLORS {
  ORANGE = "ORANGE",
  PURPLE = "PURPLE",
  BLUE = "BLUE",
  GRAY = "GRAY",
  LIGHT_GRAY = "LIGHT_GRAY",
}
