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
    case "iron":
      return "from-[#998D8B]";
    case "bronze":
      return "from-[#FFAA62]";
    case "silver":
      return "from-[#C7C7FF]";
    case "gold":
      return "from-[#FFCA2C]";
    case "platinum":
      return "from-[#84F3FF]";
    case "sapphire":
      return "from-[#434DFF]";
    case "emerald":
      return "from-[#23FE73]";
    case "ruby":
      return "from-[#FF5255]";
    case "amethyst":
      return "from-[#BB3AFF]";
    case "obsidian":
      return "from-[#7B57FF]";
    case "ether":
      return "from-[#37AEFF]";
    case "atlas":
      return "from-[#FF621E]";
    default:
      return "from-[#fff]";
  }
};

const rankToColor = (rank: string) => {
  switch (rank.toLowerCase()) {
    case "iron":
      return "#998D8B";
    case "bronze":
      return "#FFAA62";
    case "silver":
      return "#C7C7FF";
    case "gold":
      return "#FFCA2C";
    case "platinum":
      return "#84F3FF";
    case "sapphire":
      return "#434DFF";
    case "emerald":
      return "#23FE73";
    case "ruby":
      return "#FF5255";
    case "amethyst":
      return "#BB3AFF";
    case "obsidian":
      return "#7B57FF";
    case "ether":
      return "#37AEFF";
    case "atlas":
      return "#FF621E";
    default:
      return "#fff";
  }
};

export { rankToColor, rankToGradient, roleToColor };

