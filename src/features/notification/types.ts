type NotificationAdditionalDataType =
  | { type: "PAYMENT_IN_PROGRESS"; amount: number; provider: string }
  | { type: "PAYMENT_SUCCESSFUL"; amount: number; provider: string }
  | { type: "PAYMENT_FAILED"; amount: number; provider: string }
  | { type: "WITHDRAWAL_IN_PROGRESS"; amount: number; transactionId: string }
  | { type: "LEADERBOARD_REWARD"; amount: number; place: number }
  | { type: "RAFFLE_REWARD"; amount: number }
  | { type: "TRADE_SUCCESSFUL"; amount: number }
  | { type: "GIFTCARD"; amount: number }
  | { type: "PROMOCODE"; amount: number }
  | { type: "STAFF_CREDIT"; amount: number }
  | { type: "TIP_RECEIVED"; amount: number; username: string }
  | { type: "TIP_SENT"; amount: number; username: string }
  | {
      type: "LEVEL_UNLOCKED";
      level: number;
      keysAmount: number;
      caseName: string;
    };

enum NotificationCodeEnum {
  PAYMENT_IN_PROGRESS = "PAYMENT_IN_PROGRESS",
  PAYMENT_SUCCESSFUL = "PAYMENT_SUCCESSFUL",
  PAYMENT_FAILED = "PAYMENT_FAILED",
  WITHDRAWAL_IN_PROGRESS = "WITHDRAWAL_IN_PROGRESS",
  TRADE_SUCCESSFUL = "TRADE_SUCCESSFUL",
  TRADE_OFFER_SUBMITTED = "TRADE_OFFER_SUBMITTED",
  TRADE_MANUAL_APPROVAL_PENDING = "TRADE_MANUAL_APPROVAL_PENDING",
  TRADE_APPROVED_BY_USER = "TRADE_APPROVED_BY_USER",
  TRADE_REJECTED_BY_USER = "TRADE_REJECTED_BY_USER",
  GIFTCARD = "GIFTCARD",
  PROMOCODE = "PROMOCODE",
  STAFF_CREDIT = "STAFF_CREDIT",
  TIP_RECEIVED = "TIP_RECEIVED",
  TIP_SENT = "TIP_SENT",
  LEVEL_UNLOCKED = "LEVEL_UNLOCKED",
  RAFFLE_REWARD = "RAFFLE_REWARD",
  LEADERBOARD_REWARD = "LEADERBOARD_REWARD",
}

interface NotificationInterface {
  id: string;
  userId: string;
  type: "SUCCESS" | "INFO" | "ERROR";
  code: NotificationCodeEnum;
  additionalData?: NotificationAdditionalDataType;
  isRead: boolean;
  isHidden: boolean;
  createdAt: string;
}

export { NotificationCodeEnum };

export type { NotificationAdditionalDataType, NotificationInterface };
