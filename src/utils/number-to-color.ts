const numberToColor = (num: number): "red" | "black" | "gold" => {
  if (num >= 1 && num <= 7) return "red";
  if (num >= 8 && num <= 14) return "black";
  return "gold";
};

const numberToBgColor = (num: number, tile?: boolean) => {
  const color = numberToColor(num);

  return colorToClassName(color, tile);
};

const colorToClassName = (color: "red" | "black" | "gold", tile?: boolean) => {
  if (color === "red")
    return `bg-white-card border border-[#bbbbbb] ${tile ? "shadow-white-card-tile" : "shadow-white-card"}`;
  if (color === "black")
    return `bg-dark-card border border-[#2f3441] ${tile ? "shadow-dark-card-tile" : "shadow-dark-card"}`;
  if (color === "gold")
    return `bg-gold-card border border-[#FEDF78] ${tile ? "shadow-gold-card-tile" : "shadow-gold-card"}`;
  return "";
};

export { colorToClassName, numberToBgColor, numberToColor };
