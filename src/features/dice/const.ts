const DiceAutobetDefaultSettings = {
  stopOnWin: false,
  stopOnLoss: false,
  onWin: {
    increaseBy: 0,
    action: "reset" as const,
  },
  onLoss: {
    increaseBy: 0,
    action: "reset" as const,
  },
};

export { DiceAutobetDefaultSettings };

