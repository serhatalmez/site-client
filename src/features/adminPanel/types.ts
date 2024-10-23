enum EUserRoles {
  USER = "USER",
  MODERATOR = "MODERATOR",
  ADMINISTRATOR = "ADMINISTRATOR",
  OWNER = "OWNER",
}

interface StatisticsResponse {
  success: boolean;
  data: {
    type: string;
    subType?: string;
    timeKey: string;
    period: string;
    value: number;
  };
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
  steamId: string;
  tradeUrl: string;
  isAnon: boolean;
  twoFactorEnabled: boolean;
  twoFactorNeeded?: boolean;
}

interface ITradeURLForm {
  tradeUrl: string;
}

interface IReedemCodeForm {
  code: string;
}

interface ISetSettings {
  tradeUrl?: string;
  isAnon?: boolean;
}

interface IEnableTwoFactor {
  qrCode: string;
  secret: string;
}

type IMinUser = Pick<IUser, "id" | "avatar" | "displayName" | "xp" | "role">;

enum EActivityType {
  GAMES = "games",
  DEPOSITS = "deposits",
  WITHDRAWALS = "withdrawals",
  BONUSES = "bonuses",
  AFFILIATE = "affiliate",
  PROFIT = "profit",
}

enum EActivityPeriod {
  HOURLY = "hourly",
  DAILY = "daily",
  MONTHLY = "monthly",
  TOTAL = "total",
}

enum EActivitySubType {
  // Game subtypes
  ROULETTE = "ROULETTE",
  CRASH = "CRASH",
  UPGRADER = "UPGRADER",
  BLACKJACK = "BLACKJACK",
  PLINKO = "PLINKO",
  CASE_BATTLES = "CASE_BATTLES",
  // Deposit subtypes
  FIREBLOCKS = "FIREBLOCKS",
  SKINSBACK = "SKINSBACK",
}

export { EUserRoles, EActivityPeriod, EActivitySubType, EActivityType };

export type {
  ITradeURLForm,
  IUser,
  IMinUser,
  IReedemCodeForm,
  ISetSettings,
  IEnableTwoFactor,
  StatisticsResponse,
};
