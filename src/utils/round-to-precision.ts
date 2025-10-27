const roundToPrecision = (num: number, precision: number) => {
  if (typeof num === "string") {
    num = parseFloat(num);
  }

  const factor = Math.pow(10, precision);
  return Math.floor(num * factor) / factor;
};

export { roundToPrecision };
