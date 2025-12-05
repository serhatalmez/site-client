const getHouseEdge = (targetPrice: number): number => {
  return targetPrice > 15_000 ? 0.13 : 0.1;
};

export default getHouseEdge;
