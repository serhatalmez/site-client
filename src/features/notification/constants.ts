import type { NotificationCodeEnum } from "./types";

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
  WITHDRAWAL_IN_PROGRESS: "Withdraw",
  TRADE_SUCCESSFUL: "Cashier",
  TRADE_OFFER_SUBMITTED: "Cashier",
  TRADE_MANUAL_APPROVAL_PENDING: "Cashier",
  TRADE_APPROVED_BY_USER: "Cashier",
  TRADE_REJECTED_BY_USER: "Cashier",
  GIFTCARD: "Cashier",
  PROMOCODE: "Cashier",
  STAFF_CREDIT: "Bonus",
  TIP_RECEIVED: "Tip",
  TIP_SENT: "Tip",
  LEVEL_UNLOCKED: "Level UP!",
  RAFFLE_REWARD: "Bonus",
  LEADERBOARD_REWARD: "Bonus",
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

const getBgColorByType = (type: string) => {
  switch (type) {
    case "SUCCESS":
      return "bg-green-500/10";
    case "ERROR":
      return "bg-red-500/10";
    case "INFO":
      return "bg-blue-500/10";
    default:
      return "bg-green-500/10";
  }
};

const getBgColorByCode = (code: NotificationCodeEnum, type: string): string => {
  switch (code) {
    case "PAYMENT_IN_PROGRESS":
      return "bg-[#47A6FF]/10";
    case "PAYMENT_SUCCESSFUL":
      return "bg-[#58F67B]/10";
    case "PAYMENT_FAILED":
      return "bg-[#FF0000]/10";
    case "WITHDRAWAL_IN_PROGRESS":
      return "bg-[#47A6FF]/10";
    case "TRADE_SUCCESSFUL":
      return "bg-[#58F67B]/10";
    case "TRADE_OFFER_SUBMITTED":
      return "bg-[#47A6FF]/10";
    case "TRADE_MANUAL_APPROVAL_PENDING":
      return "bg-[#47A6FF]/10";
    case "TRADE_APPROVED_BY_USER":
      return "bg-[#58F67B]/10";
    case "TRADE_REJECTED_BY_USER":
      return "bg-[#FF0000]/10";
    case "GIFTCARD":
      return "bg-[#58F67B]/10";
    case "PROMOCODE":
      return "bg-[#58F67B]/10";
    case "STAFF_CREDIT":
      return "bg-[#9C7BFF]/10";
    case "TIP_RECEIVED":
      return "bg-[#9C7BFF]/10";
    case "TIP_SENT":
      return "bg-[#9C7BFF]/10";
    case "LEVEL_UNLOCKED":
      return "bg-[#ED8D3C]/10";
    case "RAFFLE_REWARD":
      return "bg-[#FFC91A]/10";
    case "LEADERBOARD_REWARD":
      return "bg-[#FFC91A]/10";
    default:
      return getBgColorByType(type);
  }
};

import Deposit from "@/icons/deposit.svg";
import LevelUp from "@/icons/level_up.svg";
import Bonus from "@/icons/rewards_bonuses.svg";
import Tip from "@/icons/tip-rain.svg";
import Withdraw from "@/icons/withdraw.svg";

const CODE_TO_ICON: Record<NotificationCodeEnum, string> = {
  PAYMENT_IN_PROGRESS: Deposit,
  PAYMENT_SUCCESSFUL: Deposit,
  PAYMENT_FAILED: Deposit,
  WITHDRAWAL_IN_PROGRESS: Withdraw,
  TRADE_SUCCESSFUL: Deposit,
  TRADE_OFFER_SUBMITTED: Deposit,
  TRADE_MANUAL_APPROVAL_PENDING: Deposit,
  TRADE_APPROVED_BY_USER: Deposit,
  TRADE_REJECTED_BY_USER: Deposit,
  GIFTCARD: Bonus,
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
    case "WITHDRAWAL_IN_PROGRESS":
      return "text-[#47A6FF]";
    case "TRADE_SUCCESSFUL":
      return "text-[#58F67B]";
    case "TRADE_OFFER_SUBMITTED":
      return "text-[#47A6FF]";
    case "TRADE_MANUAL_APPROVAL_PENDING":
      return "text-[#47A6FF]";
    case "TRADE_APPROVED_BY_USER":
      return "text-[#58F67B]";
    case "TRADE_REJECTED_BY_USER":
      return "text-[#FF0000]";
    case "GIFTCARD":
      return "text-[#58F67B]";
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
  getBgColorByType,
  getIconByCode,
  getTextColorByCode,
  getTextColorByType,
  NOTIFICATION_CODE_TEXTS,
  NotificationCodeToTitle,
};
