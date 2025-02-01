export const getPriceColor = (
  price: number,
  allItems: { price: number }[],
): "ORANGE" | "PURPLE" | "BLUE" | "GRAY" | "LIGHT_GRAY" | undefined => {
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

export enum PRICE_COLORS {
  ORANGE = "ORANGE",
  PURPLE = "PURPLE",
  BLUE = "BLUE",
  GRAY = "GRAY",
  LIGHT_GRAY = "LIGHT_GRAY",
}
