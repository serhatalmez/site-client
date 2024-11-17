const parseSkinName = (fullName: string) => {
  // Remove StatTrak™, star, quality, and wear if present
  const cleanName = fullName.replace(
    /^(★ )?(StatTrak™ )?(Souvenir )?(Factory New |Minimal Wear |Field-Tested |Well-Worn |Battle-Scarred )?/,
    "",
  );

  // Split by the | separator
  const [weaponType, skinName] = cleanName.split("|").map((s) => s.trim());

  // Remove wear rating if present
  const cleanSkinName = skinName?.replace(/\s*\([0-9.]+\)$/, "");

  return {
    weaponType,
    skinName: cleanSkinName,
  };
};
export { parseSkinName };
