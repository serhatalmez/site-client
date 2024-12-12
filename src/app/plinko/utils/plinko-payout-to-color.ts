const plinkoPayoutToColor = (payout: number, id: number) => {
  if (payout >= 2) {
    return id === 1 ? "#f33c3c" : "#f33c3c16";
  }

  if (payout >= 1) {
    return id === 1 ? "#3cf3b1" : "#3cf3b116";
  }

  return id === 1 ? "#f6c45a" : "#f6c45a16";
};

const plinkoPayoutToClassName = (payout: number, id: number) => {
  if (payout >= 2) {
    return id === 1 ? "text-payout-red" : "text-payout-red/16";
  }

  if (payout >= 1) {
    return id === 1 ? "text-payout-green" : "text-payout-green/16";
  }

  return id === 1 ? "text-payout-gold" : "text-payout-gold/16";
};

export { plinkoPayoutToClassName, plinkoPayoutToColor };
