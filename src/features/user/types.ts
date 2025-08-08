import type { LevelTier } from "@/constants/level";
import type { LevelInfo } from "@/types/level";

enum EUserRoles {
  USER = "USER",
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
  username: string;
  role: EUserRoles;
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
  lastUsernameChange: string | null;
}

interface IRedeemCodeForm {
  code: string;
}
interface IProfileUser {
  avatar: string;
  username: string;
  currentLevel: {
    Level: number;
    Tier: LevelTier;
    XP: number;
  };
  id: string;
  isPrivate: boolean;
  isBlocked: boolean;
  role: string;
  stats?: {
    totalCount?: number;
    wonCount?: number;
    lossCount?: number;
  };
  totalWager?: number;
  createdAt: string;
}
interface IEnableTwoFactor {
  qrCode: string;
  secret: string;
}

type IMinUser = Pick<
  IUser,
  | "steamId"
  | "id"
  | "avatar"
  | "username"
  | "xp"
  | "role"
  | "isAnon"
  | "currentLevel"
>;

interface ISearchUser {
  username: string;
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
  IEnableTwoFactor,
  IKYCInfo,
  IMinUser,
  IProfileUser,
  IRedeemCodeForm,
  ISearchUser,
  IUser,
};
