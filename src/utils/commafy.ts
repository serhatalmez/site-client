export const commafy = (value: number | undefined): string => {
  if (value !== undefined) {
    const newValue = value
      .toFixed(2)
      .replace(/\B(?=(\d{3})+(?!\d))/g, ",")
      .replace(".", ".");
    return newValue;
  }
  return "0,00";
};
