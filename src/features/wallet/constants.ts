import { WithdrawFeeLevelEnum } from "./types";

const NetworkColorClasses: Record<string, string> = {
  ERC20: "text-[#627EEA] bg-[#272E4A]",
  TRC20: "text-[#C70000] bg-[#C7000025]",
  LTC: "text-[#949494] bg-[#94949450]",
  BTC: "text-[#f69c3d] bg-[#f69c3d25]",
};

const WithdrawFeeLevelLabels = {
  [WithdrawFeeLevelEnum.HIGH]: "Fast",
  [WithdrawFeeLevelEnum.MEDIUM]: "Medium",
  [WithdrawFeeLevelEnum.LOW]: "Slow",
};

export { NetworkColorClasses, WithdrawFeeLevelLabels };
