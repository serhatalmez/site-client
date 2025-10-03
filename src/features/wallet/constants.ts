import { WithdrawFeeLevelEnum } from "./types";

const NetworkColorClasses: Record<string, string> = {
  ERC20: "text-[#627EEA] bg-[#272E4A]",
  TRC20: "text-[#C70000] bg-[#C7000025]",
  LTC: "text-[#949494] bg-[#94949450]",
  BTC: "text-[#f69c3d] bg-[#f69c3d25]",
};

const ProviderColorClasses: Record<string, string> = {
  KINGUIN: "text-[#FFB800] bg-[#FFB80025]",
  PULSE: "text-[#FF4D00] bg-[#FF4D0025]",
  VERSOLITE: "text-[#00BFFF] bg-[#00BFFF25]",
};

const WithdrawFeeLevelLabels = {
  [WithdrawFeeLevelEnum.HIGH]: "Fast",
  [WithdrawFeeLevelEnum.MEDIUM]: "Medium",
  [WithdrawFeeLevelEnum.LOW]: "Slow",
};

const KinguinGiftcardVariants = [
  {
    logo: "/assets/v2/cashier/providers-v.2.3/giftcards/code-5.webp",
    link: "https://www.kinguin.net/category/294287/csgold-5-gift-card?referrer=csgold.bet",
    name: "$5 Giftcard",
  },
  {
    logo: "/assets/v2/cashier/providers-v.2.3/giftcards/code-10.webp",
    link: "https://www.kinguin.net/category/294292/csgold-10-gift-card?referrer=csgold.bet",
    name: "$10 Giftcard",
  },
  {
    logo: "/assets/v2/cashier/providers-v.2.3/giftcards/code-25.webp",
    link: "https://www.kinguin.net/category/294293/csgold-25-gift-card?referrer=csgold.bet",
    name: "$25 Giftcard",
  },
  {
    logo: "/assets/v2/cashier/providers-v.2.3/giftcards/code-50.webp",
    link: "https://www.kinguin.net/category/294294/csgold-50-gift-card?referrer=csgold.bet",
    name: "$50 Giftcard",
  },
  {
    logo: "/assets/v2/cashier/providers-v.2.3/giftcards/code-100.webp",
    link: "https://www.kinguin.net/category/294296/csgold-100-gift-card?referrer=csgold.bet",
    name: "$100 Giftcard",
  },
  {
    logo: "/assets/v2/cashier/providers-v.2.3/giftcards/code-250.webp",
    link: "https://www.kinguin.net/category/294298/csgold-250-gift-card?referrer=csgold.bet",
    name: "$250 Giftcard",
  },
  {
    logo: "/assets/v2/cashier/providers-v.2.3/giftcards/code-500.webp",
    link: "https://www.kinguin.net/category/294299/csgold-500-gift-card?referrer=csgold.bet",
    name: "$500 Giftcard",
  },
];

const nonZeroDigits = "123456789";
const charset = `ABCDEFGHIJKLMNPQRSTUVWXYZ${nonZeroDigits}`;
const VersoliteGiftcardRegex = new RegExp(
  `^VSL[${nonZeroDigits}]-[${charset}]{4}-[${charset}]{4}-[${charset}]{3}\\d$`,
);
const VersoliteGiftcardVariants = [
  {
    logo: "/assets/v2/cashier/providers-v.2.3/giftcards/code-5.webp",
    link: "https://versolite.gg/product/one-click?product_id=UHJvZHVjdDoxNTQx&variant_id=UHJvZHVjdFZhcmlhbnQ6MTYwNA==",
    name: "$5 Giftcard",
  },
  {
    logo: "/assets/v2/cashier/providers-v.2.3/giftcards/code-10.webp",
    link: "https://versolite.gg/product/one-click?product_id=UHJvZHVjdDoxNTQx&variant_id=UHJvZHVjdFZhcmlhbnQ6MTYwMw==",
    name: "$10 Giftcard",
  },
  {
    logo: "/assets/v2/cashier/providers-v.2.3/giftcards/code-25.webp",
    link: "https://versolite.gg/product/one-click?product_id=UHJvZHVjdDoxNTQx&variant_id=UHJvZHVjdFZhcmlhbnQ6MTYwNQ==",
    name: "$25 Giftcard",
  },
  {
    logo: "/assets/v2/cashier/providers-v.2.3/giftcards/code-50.webp",
    link: "https://versolite.gg/product/one-click?product_id=UHJvZHVjdDoxNTQx&variant_id=UHJvZHVjdFZhcmlhbnQ6MTYwNg==",
    name: "$50 Giftcard",
  },
  {
    logo: "/assets/v2/cashier/providers-v.2.3/giftcards/code-100.webp",
    link: "https://versolite.gg/product/one-click?product_id=UHJvZHVjdDoxNTQx&variant_id=UHJvZHVjdFZhcmlhbnQ6MTYwNw==",
    name: "$100 Giftcard",
  },
];

export {
  KinguinGiftcardVariants,
  NetworkColorClasses,
  ProviderColorClasses,
  VersoliteGiftcardRegex,
  VersoliteGiftcardVariants,
  WithdrawFeeLevelLabels,
};
