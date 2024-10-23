import CryptoJS from "crypto-js";

const generateSha256Hash = (input: string): string => {
  return CryptoJS.SHA256(input).toString(CryptoJS.enc.Hex);
};

export { generateSha256Hash };
