const parseSkinName = (fullName: string) => {
  // Remove StatTrak™, star, quality prefix, wear rating in parentheses, and parentheses
  const cleanName = fullName
    .replace(/^(★ )?(StatTrak™ )?(Souvenir )?/, "")
    .replace(/\s*\([0-9.]+\)$/, "")
    .replace(
      /(Factory New|Minimal Wear|Field-Tested|Well-Worn|Battle-Scarred)\s*/,
      "",
    )
    .replace(/[()]/g, ""); // Remove parentheses

  // Split by the | separator
  const [weaponType, skinName] = cleanName.split("|").map((s) => s.trim());

  return {
    weaponType,
    skinName,
  };
};

const stringCleaner = (str: string) => {
  return str
    .toLowerCase()
    .replace(/_/g, " ")
    .replace(/\b\w/g, (char) => char.toUpperCase());
};

const formatTransactionTime = (time: string): string => {
  return new Date(time).toLocaleString(undefined, {
    year: "numeric",
    month: "short",
    day: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
};

export { formatTransactionTime, parseSkinName, stringCleaner };
