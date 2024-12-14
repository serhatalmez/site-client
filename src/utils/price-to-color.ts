const PRICE_COLORS = {
  ORANGE: "#FF730F", // Top tier (95%+)
  PURPLE: "#8F0FFF", // High tier (85-95%)
  BLUE: "#4060FF", // Mid tier (50-85%)
  GRAY: "#8F8F8F", // Low tier (15-50%)
  LIGHT_GRAY: "#BFBFBF", // Bottom tier (0-15%)
};

export const getPriceColor = (price: number, allItems: { price: number }[]) => {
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

export const getPriceColorKey = (
  price: number,
  allItems: { price: number }[],
) => {
  if (!price || !allItems?.length) return "LIGHT_GRAY";

  const validPrices = allItems
    .map((item) => item.price)
    .filter((p) => typeof p === "number" && !isNaN(p));

  if (validPrices.length === 0) return "LIGHT_GRAY";

  const sorted = [...validPrices].sort((a, b) => a - b);
  const getPercentile = (percent: number) =>
    sorted[Math.floor(sorted.length * percent)];

  const p95 = getPercentile(0.95);
  const p85 = getPercentile(0.85);
  const p50 = getPercentile(0.5);
  const p15 = getPercentile(0.15);

  if (price >= p95) return "ORANGE";
  if (price >= p85) return "PURPLE";
  if (price >= p50) return "BLUE";
  if (price >= p15) return "GRAY";
  return "LIGHT_GRAY";
};

export { PRICE_COLORS };
