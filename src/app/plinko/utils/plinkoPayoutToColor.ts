const plinkoPayoutToColor = (payout: number, id: number) => {
  if (payout >= 2) {
    return id === 1 ? "#f33c3c" : "#f33c3c16";
  }

  if (payout >= 1) {
    return id === 1 ? "#3cf3b1" : "#3cf3b116";
  }

  return id === 1 ? "#f6c45a" : "#f6c45a16";
};

export { plinkoPayoutToColor };
