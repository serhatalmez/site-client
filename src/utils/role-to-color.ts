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

const rankToGradient = (rank: string) => {
  switch (rank.toLowerCase()) {
    case "gladiator":
      return "from-[#f9c67c]";
    case "archer":
      return "from-[#a97156]";
    case "centurion":
      return "from-[#bcd81d]";
    case "senator":
      return "from-[#2c5cde]";
    case "amethyst":
      return "from-[#de363f]";
    case "emperor":
      return "from-[#cdb7d3]";
    default:
      return "from-[#fff]";
  }
};

const rankToColor = (rank: string) => {
  switch (rank.toLowerCase()) {
    case "gladiator":
      return "#3B352C";
    case "archer":
      return "#41322E";
    case "centurion":
      return "#373B2C";
    case "senator":
      return "#283052";
    case "amethyst":
      return "#3B2C2C";
    case "emperor":
      return "#5b585c";
    default:
      return "#5b585c";
  }
};

const rankToBorder = (rank: string) => {
  switch (rank.toLowerCase()) {
    case "gladiator":
      return "border-[#f9c67c]";
    case "archer":
      return "border-[#a97156]";
    case "centurion":
      return "border-[#bcd81d]";
    case "senator":
      return "border-[#2c5cde]";
    case "amethyst":
      return "border-[#de363f]";
    case "emperor":
      return "border-[#cdb7d3]";
    default:
      return "border-[#fff]";
  }
};

export { rankToBorder, rankToColor, rankToGradient, roleToColor };
