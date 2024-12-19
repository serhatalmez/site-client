const numberToColor = (num: number): "red" | "black" | "gold" => {
  if (num >= 1 && num <= 7) return "red";
  if (num >= 8 && num <= 14) return "black";
  return "gold";
};

const numberToBgColor = (num: number) => {
  if (num >= 1 && num <= 7)
    return "bg-white-card border border-[#bbbbbb] shadow-red-card";
  if (num >= 8 && num <= 14)
    return "bg-dark-card border border-[#20232C] shadow-black-card";
  return "bg-gold-card border border-[#FEDF78] shadow-gold-card";
};

export { numberToBgColor, numberToColor };
