type TransactionWay = "INCOMING" | "OUTGOING";
type TransactionProvider =
  | "CSGOLD"
  | "FIREBLOCKS"
  | "SKINSBACK"
  | "KINGUIN"
  | "NICHECLEAR"
  | "PULSE";
type NotificationAdditionalDataType =
  | {
      type: "PAYMENT_IN_PROGRESS";
      amount: number;
      provider: TransactionProvider;
      way: TransactionWay;
    }
  | {
      type: "PAYMENT_SUCCESSFUL";
      amount: number;
      provider: TransactionProvider;
      way: TransactionWay;
    }
  | {
      type: "PAYMENT_FAILED";
      amount: number;
      provider: TransactionProvider;
      way: TransactionWay;
    }
  | {
      type: "PAYMENT_MANUAL_APPROVAL_PENDING";
      amount: number;
      provider: TransactionProvider;
      way: TransactionWay;
    }
  | { type: "LEADERBOARD_REWARD"; amount: number; place: number }
  | { type: "RAFFLE_REWARD"; amount: number }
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
  PAYMENT_MANUAL_APPROVAL_PENDING = "PAYMENT_MANUAL_APPROVAL_PENDING",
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

export type {
  NotificationAdditionalDataType,
  NotificationInterface,
  TransactionProvider,
};
