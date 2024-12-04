const calculateChance = (amount: number, targetPrice: number) => {
  const multiplier = targetPrice / amount;

  const chance = 1 / multiplier;
  // 10 % House edge
  let chanceWithHouseEdge = chance * (1 - 0.1);

  // 20 % House edge if skin is over 8000
  if (targetPrice > 8000) {
    chanceWithHouseEdge = chance * (1 - 0.2);
  }

  return chanceWithHouseEdge;
};

export { calculateChance };
