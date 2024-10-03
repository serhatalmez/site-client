const numberToColor = (num: number): string => {
  if (num >= 1 && num <= 7) return "red";
  else if (num >= 8 && num <= 14) return "black";
  else return "gold";
};

export { numberToColor };
