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
    <div className="flex items-center justify-center gap-1">
      {icon}
      <p className="text-sm font-thin">{text}</p>
    </div>
  );
};

interface BattleModeBadgeProps {
  mode: string;
}

export { BattleModeBadge };
