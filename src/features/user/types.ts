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
}

interface IRefreshToken {
  success: boolean;
  data: {
    accessToken: string;
    expiresAt: number;
  };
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

type IMinUser = Pick<IUser, "id" | "avatar" | "displayName" | "xp" | "role">;

export { EUserRoles };

export type {
  ITradeURLForm,
  IUser,
  IMinUser,
  IRefreshToken,
  IReedemCodeForm,
  ISetSettings,
};
