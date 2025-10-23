import type { LevelTier } from "@/features/app/constants/level";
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
  email: string | null;
  ask2FA: boolean;
  emailVerified: boolean;
  hasPassword: boolean;
  steamId: string | null;
  discordId: string | null;
  twitterId: string | null;
  googleId: string | null;
  tradeUrl: string | null;
  isAnon: boolean;
  isPrivate: boolean;
  twoFactorEnabled: boolean;
  role: "USER" | "MODERATOR" | "ADMINISTRATOR" | "OWNER" | "YOUTUBER";
  totalDeposit: number;
  totalWager: number;
  xp: number;
  language:
    | "EN"
    | "ZH"
    | "HI"
    | "ES"
    | "AR"
    | "BN"
    | "PT"
    | "RU"
    | "UR"
    | "ID"
    | "FIL";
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
  currentLevel: LevelInfo;
  nextLevel: LevelInfo;
  nextTier: LevelInfo;
  levelProgress: number;
  primaryAuthMethod: "CSGOLD" | "STEAM" | "GOOGLE";
  lastUsernameChange: string | null;
  supportHash: string;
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
  IKYCInfo,
  IMinUser,
  IProfileUser,
  IRedeemCodeForm,
  ISearchUser,
  IUser,
};
