import type { NotificationCodeEnum, TransactionProvider } from "./types";

const NOTIFICATION_CODE_TEXTS: Record<string, string> = {
  TRADE_OFFER_SUBMITTED: "Trade offer submitted",
  TRADE_MANUAL_APPROVAL_PENDING: "Trade manual approval pending",
  TRADE_APPROVED_BY_USER: "Trade approved by user",
  TRADE_REJECTED_BY_USER: "Trade rejected by user",
};

const NotificationCodeToTitle: Record<NotificationCodeEnum, string> = {
  PAYMENT_IN_PROGRESS: "Deposit",
  PAYMENT_SUCCESSFUL: "Deposit",
  PAYMENT_FAILED: "Deposit",
  PAYMENT_MANUAL_APPROVAL_PENDING: "Deposit",
  PROMOCODE: "Cashier",
  STAFF_CREDIT: "Bonus",
  TIP_RECEIVED: "Tip",
  TIP_SENT: "Tip",
  LEVEL_UNLOCKED: "Level UP!",
  RAFFLE_REWARD: "Bonus",
  LEADERBOARD_REWARD: "Bonus",
};

const ProviderCodeToName: Record<TransactionProvider, string> = {
  CSGOLD: "CSGOLD",
  FIREBLOCKS: "crypto",
  SKINSBACK: "skins",
  KINGUIN: "gift cards",
  NICHECLEAR: "credit/debit card",
  PULSE: "gift cards",
};

const getTextColorByType = (type: string) => {
  switch (type) {
    case "SUCCESS":
      return "text-green-500";
    case "ERROR":
      return "text-red-500";
    case "INFO":
      return "text-blue-500";
    default:
      return "text-green-500";
  }
};

const getBgColorByCode = (code: NotificationCodeEnum): string => {
  switch (code) {
    case "PAYMENT_IN_PROGRESS":
      return "bg-gradient-to-t from-[#003C75]/30 to-[#0D2338]/30";
    case "PAYMENT_SUCCESSFUL":
      return "bg-gradient-to-t from-[#254C3E]/30 to-[#14C46F]/30";
    case "PAYMENT_FAILED":
      return "bg-gradient-to-t from-[#481111]/30 to-[#C41414]/30";
    case "PAYMENT_MANUAL_APPROVAL_PENDING":
      return "bg-gradient-to-t from-[#003C75]/30 to-[#0D2338]/30";
    case "PROMOCODE":
      return "bg-gradient-to-t from-[#481111]/30 to-[#C41414]/30";
    case "STAFF_CREDIT":
      return "bg-gradient-to-t from-[#32254C]/30 to-[#640BBE]/30";
    case "TIP_RECEIVED":
      return "bg-gradient-to-t from-[#32254C]/30 to-[#640BBE]/30";
    case "TIP_SENT":
      return "bg-gradient-to-t from-[#32254C]/30 to-[#640BBE]/30";
    case "LEVEL_UNLOCKED":
      return "bg-gradient-to-t from-[#482A11]/30 to-[#C45514]/30";
    case "RAFFLE_REWARD":
      return "bg-gradient-to-t from-[#543E22]/30 to-[#C49814]/30";
    case "LEADERBOARD_REWARD":
      return "bg-gradient-to-t from-[#543E22]/30 to-[#C49814]/30";
    default:
      return "bg-gradient-to-t from-[#003C75]/30 to-[#0D2338]/30";
  }
};

import Deposit from "@/icons/deposit.svg";
import LevelUp from "@/icons/level_up.svg";
import Bonus from "@/icons/rewards_bonuses.svg";
import Tip from "@/icons/tip-rain.svg";

const CODE_TO_ICON: Record<NotificationCodeEnum, string> = {
  PAYMENT_IN_PROGRESS: Deposit,
  PAYMENT_SUCCESSFUL: Deposit,
  PAYMENT_FAILED: Deposit,
  PAYMENT_MANUAL_APPROVAL_PENDING: Deposit,
  PROMOCODE: Bonus,
  STAFF_CREDIT: Bonus,
  TIP_RECEIVED: Tip,
  TIP_SENT: Tip,
  LEVEL_UNLOCKED: LevelUp,
  RAFFLE_REWARD: Bonus,
  LEADERBOARD_REWARD: Bonus,
};

const getIconByCode = (
  code: NotificationCodeEnum,
): React.FC<React.SVGProps<SVGSVGElement>> | null => {
  const IconComponent = CODE_TO_ICON[code];
  if (IconComponent) {
    return IconComponent as unknown as React.FC<React.SVGProps<SVGSVGElement>>;
  }
  return null;
};

const getTextColorByCode = (
  code: NotificationCodeEnum,
  type: string,
): string => {
  switch (code) {
    case "PAYMENT_IN_PROGRESS":
      return "text-[#47A6FF]";
    case "PAYMENT_SUCCESSFUL":
      return "text-[#58F67B]";
    case "PAYMENT_FAILED":
      return "text-[#FF0000]";
    case "PAYMENT_MANUAL_APPROVAL_PENDING":
      return "text-[#47A6FF]";
    case "PROMOCODE":
      return "text-[#58F67B]";
    case "STAFF_CREDIT":
      return "text-[#9C7BFF]";
    case "TIP_RECEIVED":
      return "text-[#9C7BFF]";
    case "TIP_SENT":
      return "text-[#9C7BFF]";
    case "LEVEL_UNLOCKED":
      return "text-[#ED8D3C]";
    case "RAFFLE_REWARD":
      return "text-[#FFC91A]";
    case "LEADERBOARD_REWARD":
      return "text-[#FFC91A]";
    default:
      return getTextColorByType(type);
  }
};
export {
  getBgColorByCode,
  getIconByCode,
  getTextColorByCode,
  getTextColorByType,
  NOTIFICATION_CODE_TEXTS,
  NotificationCodeEnum,
  NotificationCodeToTitle,
  ProviderCodeToName,
};
