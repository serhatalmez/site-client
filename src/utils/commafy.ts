export const commafy = (value: number | string | undefined | null): string => {
  if (value != null) {
    const numValue = typeof value === "string" ? parseFloat(value) : value;
    if (!isNaN(numValue)) {
      const newValue = numValue
        .toFixed(2)
        .replace(/\B(?=(\d{3})+(?!\d))/g, ",")
        .replace(".", ".");
      return newValue;
    }
  }
  return "0,00";
};

export const commafyNoDecimal = (value: number | undefined): string => {
  if (value !== undefined) {
    const newValue = value
      .toFixed(0)
      .replace(/\B(?=(\d{3})+(?!\d))/g, ",")
      .replace(".", ".");
    return newValue;
  }
  return "0";
};
