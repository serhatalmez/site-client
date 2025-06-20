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

export { NOTIFICATION_CODE_TEXTS, NotificationCodeToTitle };
