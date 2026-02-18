import { WithdrawFeeLevelEnum } from "./types";

const NetworkColorClasses: Record<string, string> = {
  ERC20: "text-[#627EEA] bg-[#272E4A]",
  TRC20: "text-[#C70000] bg-[#C7000025]",
  LTC: "text-[#949494] bg-[#94949450]",
  BTC: "text-[#f69c3d] bg-[#f69c3d25]",
};

const ProviderColorClasses: Record<string, string> = {
  SWAPPED: "text-[#c300ff] bg-[#3f0152]",
  NICHECLEAR: "text-[#00BFFF] bg-[#00BFFF25]",
};

const WithdrawFeeLevelLabels = {
  [WithdrawFeeLevelEnum.HIGH]: "Fast",
  [WithdrawFeeLevelEnum.MEDIUM]: "Medium",
  [WithdrawFeeLevelEnum.LOW]: "Slow",
};

const KinguinGiftcardVariants = [
  {
    gemCount: 1,
    link: "https://www.kinguin.net/category/294287/csgold-5-gift-card?referrer=csgold.bet",
    name: "Buy for $5",
    depositAmount: 5 * 1.64,
  },
  {
    gemCount: 2,
    link: "https://www.kinguin.net/category/294292/csgold-10-gift-card?referrer=csgold.bet",
    name: "Buy for $10",
    depositAmount: 10 * 1.64,
  },
  {
    gemCount: 3,
    link: "https://www.kinguin.net/category/294293/csgold-25-gift-card?referrer=csgold.bet",
    name: "Buy for $25",
    depositAmount: 25 * 1.64,
  },
  {
    gemCount: 4,
    link: "https://www.kinguin.net/category/294294/csgold-50-gift-card?referrer=csgold.bet",
    name: "Buy for $50",
    depositAmount: 50 * 1.64,
  },
  {
    gemCount: 5,
    link: "https://www.kinguin.net/category/294296/csgold-100-gift-card?referrer=csgold.bet",
    name: "Buy for $100",
    depositAmount: 100 * 1.64,
  },
  {
    gemCount: 6,
    link: "https://www.kinguin.net/category/294298/csgold-250-gift-card?referrer=csgold.bet",
    name: "Buy for $250",
    depositAmount: 250 * 1.64,
  },
  {
    gemCount: 7,
    link: "https://www.kinguin.net/category/294299/csgold-500-gift-card?referrer=csgold.bet",
    name: "Buy for $500",
    depositAmount: 500 * 1.64,
  },
];

const nonZeroDigits = "123456789";
const charset = `ABCDEFGHIJKLMNPQRSTUVWXYZ${nonZeroDigits}`;
const VersoliteGiftcardRegex = new RegExp(
  `^VSL[${nonZeroDigits}]-[${charset}]{4}-[${charset}]{4}-[${charset}]{3}\\d$`,
);
const VersoliteGiftcardVariants = [
  {
    gemCount: 1,
    logo: "/assets/v2/cashier/providers-v.2.3/giftcards/code-5.webp",
    link: "https://versolite.gg/product/one-click?product_id=UHJvZHVjdDoxNTQx&variant_id=UHJvZHVjdFZhcmlhbnQ6MTYwNA==",
    name: "Buy for $5",
    depositAmount: 5 * 1.64,
  },
  {
    gemCount: 2,
    logo: "/assets/v2/cashier/providers-v.2.3/giftcards/code-10.webp",
    link: "https://versolite.gg/product/one-click?product_id=UHJvZHVjdDoxNTQx&variant_id=UHJvZHVjdFZhcmlhbnQ6MTYwMw==",
    name: "Buy for $10",
    depositAmount: 10 * 1.64,
  },
  {
    gemCount: 3,
    logo: "/assets/v2/cashier/providers-v.2.3/giftcards/code-25.webp",
    link: "https://versolite.gg/product/one-click?product_id=UHJvZHVjdDoxNTQx&variant_id=UHJvZHVjdFZhcmlhbnQ6MTYwNQ==",
    name: "Buy for $25",
    depositAmount: 25 * 1.64,
  },
  {
    gemCount: 4,
    logo: "/assets/v2/cashier/providers-v.2.3/giftcards/code-50.webp",
    link: "https://versolite.gg/product/one-click?product_id=UHJvZHVjdDoxNTQx&variant_id=UHJvZHVjdFZhcmlhbnQ6MTYwNg==",
    name: "Buy for $50",
    depositAmount: 50 * 1.64,
  },
  {
    gemCount: 5,
    logo: "/assets/v2/cashier/providers-v.2.3/giftcards/code-100.webp",
    link: "https://versolite.gg/product/one-click?product_id=UHJvZHVjdDoxNTQx&variant_id=UHJvZHVjdFZhcmlhbnQ6MTYwNw==",
    name: "Buy for $100",
    depositAmount: 100 * 1.64,
  },
];

export {
  KinguinGiftcardVariants,
  NetworkColorClasses,
  ProviderColorClasses,
  VersoliteGiftcardRegex,
  VersoliteGiftcardVariants,
  WithdrawFeeLevelLabels
};

