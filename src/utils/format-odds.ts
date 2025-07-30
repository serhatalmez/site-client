const formatOdds = (odds: number) => {
  const percent = odds * 100;

  if (percent >= 0.01) return `${percent.toFixed(2)}%`;
  if (percent >= 0.001) return `${percent.toFixed(4)}%`;
  return `< 0.001%`;
};

export { formatOdds };
