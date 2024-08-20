export const commafy = (value: number | undefined): string => {
  if (value !== undefined) {
    const newValue = value.toString().includes(".")
      ? value.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ",")
      : value.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return newValue;
  }
  return "0.00";
};
