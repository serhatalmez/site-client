const getFullNameFormattedWithLowerCaseAndDash = (fullName: string) => {
  const allowedCharacters =
    "abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789-";

  let result = "";

  for (let i = 0; i < fullName.length; i += 1) {
    const char = fullName.charAt(i).toLowerCase();

    if (allowedCharacters.includes(char)) {
      result += char;
    } else if (char === " ") {
      result += "-";
    }
  }

  result = result.replace(/-{2,}/g, "-");

  result = result.replace(/^-+|-+$/g, "");

  return result;
};

export { getFullNameFormattedWithLowerCaseAndDash };
