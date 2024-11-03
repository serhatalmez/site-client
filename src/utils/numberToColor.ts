const numberToColor = (num: number): "red" | "black" | "gold" => {
  if (num >= 1 && num <= 7) return "red";
  if (num >= 8 && num <= 14) return "black";
  return "gold";
};

const numberToBgColor = (num: number) => {
  if (num >= 1 && num <= 7) return "bg-white-card border-2 border-white-b";
  if (num >= 8 && num <= 14) return "bg-dark-card border-2 border-gray-17";
  return "bg-gold-card border-2 border-gold-main";
};

export { numberToBgColor, numberToColor };
