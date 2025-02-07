import type { LevelInfo } from "@/types/level";

enum EUserRoles {
  USER = "USER",
  VISITOR = "VISITOR",
  UNVERIFIED = "UNVERIFIED_USER",
  MODERATOR = "MODERATOR",
  ADMINISTRATOR = "ADMINISTRATOR",
  OWNER = "OWNER",
  YOUTUBER = "YOUTUBER",
}

interface IRedeemCodeForm {
  code: string;
}

interface IUser {
  id: string;
  avatar: string;
  role: EUserRoles;
  displayName: string;
  xp: number;
  wallet: {
    id: string;
    balance: number;
  };
  restrictions: {
    isRestricted: boolean;
    expiresAt: string;
    description: string;
    locktype: string;
  }[];
  generalRestriction: {
    isRestricted: false;
    expiresAt?: string;
    description: string;
  };
  steamId: string;
  tradeUrl: string;
  currentLevel: LevelInfo;
  nextLevel: LevelInfo;
  nextTier: LevelInfo;
  levelProgress: number;
  isAnon: boolean;
  isPrivate: boolean;
  twoFactorEnabled: boolean;
  twoFactorNeeded?: boolean;
  discordId: string | null;
  twitterId: string | null;
  totalDeposit: number;
  totalWager: number;
}

interface ITradeURLForm {
  tradeUrl: string;
}

interface IRedeemCodeForm {
  code: string;
}

interface ISetSettings {
  tradeUrl?: string;
  isAnon?: boolean;
}

interface ISetSettingsResponse {
  tradeUrl: string;
  isAnon: boolean;
}

interface IEnableTwoFactor {
  qrCode: string;
  secret: string;
}

interface ICashier {
  type: "DEPOSIT" | "WITHDRAW";
}

interface ICryptoModal {
  type: "DEPOSIT" | "WITHDRAW";
  provider: string;
}

type IMinUser = Pick<
  IUser,
  | "steamId"
  | "id"
  | "avatar"
  | "displayName"
  | "xp"
  | "role"
  | "isAnon"
  | "currentLevel"
>;

interface ISearchUser {
  displayName: string;
  userId: string;
  avatar: string;
  steamId: string;
}

interface IKYCInfo {
  firstName: string;
  lastName: string;
  email: string;
  dob: string;
}

export { EUserRoles };

export type {
  ICashier,
  ICryptoModal,
  IEnableTwoFactor,
  IKYCInfo,
  IMinUser,
  IRedeemCodeForm,
  ISearchUser,
  ISetSettings,
  ISetSettingsResponse,
  ITradeURLForm,
  IUser,
};
