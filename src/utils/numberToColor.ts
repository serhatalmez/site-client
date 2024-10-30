const numberToColor = (num: number): "red" | "black" | "gold" => {
  if (num >= 1 && num <= 7) return "red";
  else if (num >= 8 && num <= 14) return "black";
  else return "gold";
};

const numberToBgColor = (
  num: number
): "bg-white-card" | "bg-dark-card" | "bg-gold-card" => {
  if (num >= 1 && num <= 7) return "bg-white-card";
  else if (num >= 8 && num <= 14) return "bg-dark-card";
  else return "bg-gold-card";
};

export { numberToColor, numberToBgColor };
