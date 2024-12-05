import { EUserRoles } from "@/features/user/types";

const roleToColor = (role: EUserRoles) => {
  switch (role) {
    case EUserRoles.USER:
      return "#fff";
    case EUserRoles.MODERATOR:
      return "#9F58F6";
    case EUserRoles.ADMINISTRATOR:
      return "#58F67B";
    case EUserRoles.OWNER:
      return "#F5BE39";
    default:
      return "#fff";
  }
};

export { roleToColor };
