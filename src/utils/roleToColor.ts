import { EUserRoles } from "@/features/user/types";

const roleToColor = (role: EUserRoles) => {
  switch (role) {
    case EUserRoles.USER:
      return "#fff";
    case EUserRoles.MODERATOR:
      return "#3CF3B1";
    case EUserRoles.ADMINISTRATOR:
      return "#FC8271";
    case EUserRoles.OWNER:
      return "#F6C358";
  }
};

export { roleToColor };
