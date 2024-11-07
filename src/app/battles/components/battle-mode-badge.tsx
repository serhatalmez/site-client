import { Box } from "@/components/Box";
import { Icons } from "@/constants/icons";

const BattleModeBadge = ({ mode }: BattleModeBadgeProps) => {
  let icon;
  let text;

  switch (mode) {
    case "NORMAL":
      icon = <Icons.BattleNormal />;
      text = "Normal";
      break;
    case "CURSED":
      icon = <Icons.BattleCursed />;
      text = "Cursed";
      break;
    case "GROUP":
      icon = <Icons.BattleGroup />;
      text = "Group";
      break;
  }

  return (
    <Box className="flex items-center px-2" color="gray">
      {icon}
      <span className="ml-1.5 text-sm font-thin">{text}</span>
    </Box>
  );
};

interface BattleModeBadgeProps {
  mode: string;
}

export { BattleModeBadge };
