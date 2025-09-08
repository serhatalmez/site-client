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
  LIGHT_GRAY = "LIGHT_GRAY",
  GRAY = "GRAY",
  LIGHT_BLUE = "LIGHT_BLUE",
  BLUE = "BLUE",
  PINK = "PINK",
  RED = "RED",
  GOLD = "GOLD",
  ORANGE = "ORANGE",
}
