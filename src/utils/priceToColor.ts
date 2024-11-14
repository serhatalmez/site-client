const PRICE_COLORS = {
  PURPLE: "#8F0FFF", // Highest tier
  BLUE: "#4060FF", // High tier
  ORANGE: "#FF730F", // Medium-high tier
  LIGHT_GRAY: "#BFBFBF", // Base tier
};

export const getPriceColor = (price: number, allItems: any[]) => {
  if (!price || !allItems?.length) return PRICE_COLORS.LIGHT_GRAY;

  const allPrices = allItems
    .map((item) => item.price)
    .filter((p) => typeof p === "number" && !isNaN(p))
    .sort((a, b) => b - a);

  const maxPrice = allPrices[0];
  const percentile75 = allPrices[Math.floor(allItems.length * 0.25)];
  const percentile50 = allPrices[Math.floor(allItems.length * 0.5)];

  if (price >= maxPrice * 0.8) {
    return PRICE_COLORS.ORANGE;
  } else if (price >= percentile75) {
    return PRICE_COLORS.PURPLE;
  } else if (price >= percentile50) {
    return PRICE_COLORS.BLUE;
  } else {
    return PRICE_COLORS.LIGHT_GRAY;
  }
};

export const getPriceColors = () => PRICE_COLORS;
