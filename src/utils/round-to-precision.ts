const roundToPrecision = (num: string | number, precision = 2) => {
  if (typeof num === "string") {
    num = parseFloat(num);
  }

  const factor = Math.pow(10, precision);
  return Math.floor(num * factor) / factor;
};

export { roundToPrecision };

