const formatTimeEpoch = (epoch: number): string => {
  const now = Date.now();

  const difference = epoch - now;

  if (difference <= 0) return "Redeem";

  const hours = Math.floor(difference / (1000 * 60 * 60));
  const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
  const seconds = Math.floor((difference % (1000 * 60)) / 1000);

  return `${String(hours).padStart(2, "0")}:${String(minutes).padStart(2, "0")}:${String(seconds).padStart(2, "0")}`;
};

export { formatTimeEpoch };
