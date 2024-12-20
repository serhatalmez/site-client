const numberToColor = (num: number): "red" | "black" | "gold" => {
  if (num >= 1 && num <= 7) return "red";
  if (num >= 8 && num <= 14) return "black";
  return "gold";
};

const numberToBgColor = (num: number) => {
  const color = numberToColor(num);

  return colorToClassName(color);
};

const colorToClassName = (color: "red" | "black" | "gold") => {
  if (color === "red")
    return "bg-white-card border border-[#bbbbbb] shadow-red-card";
  if (color === "black")
    return "bg-dark-card border border-[#20232C] shadow-black-card";
  if (color === "gold")
    return "bg-gold-card border border-[#FEDF78] shadow-gold-card";
  return "";
};

export { colorToClassName, numberToBgColor, numberToColor };
