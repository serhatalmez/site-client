const leaderboardRatio: Record<number, number> = {
  0: 0.5,
  1: 0.25,
  2: 0.125,
  3: 0.05,
  4: 0.0375,
  5: 0.025,
  6: 0.0125,
};

const getPrizeForPosition = (totalPrize: number, position: number) => {
  return totalPrize * (leaderboardRatio[position] ?? 0.002);
};

export { getPrizeForPosition };
