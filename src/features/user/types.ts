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
}

type IMinUser = Pick<IUser, "id" | "avatar" | "displayName" | "xp" | "role">;

export { EUserRoles };

export type { IUser, IMinUser };
