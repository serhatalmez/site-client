enum EUserRoles {
  USER = "USER",
  MODERATOR = "MODERATOR",
  ADMINISTRATOR = "ADMINISTRATOR",
  OWNER = "OWNER",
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
  tradeUrl: string;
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
  tradeUrl: string;
}

interface IEnableTwoFactor {
  qrCode: string;
  secret: string;
}

type IMinUser = Pick<IUser, "id" | "avatar" | "displayName" | "xp" | "role">;

export { EUserRoles };

export type {
  ITradeURLForm,
  IUser,
  IMinUser,
  IReedemCodeForm,
  ISetSettings,
  IEnableTwoFactor,
};
