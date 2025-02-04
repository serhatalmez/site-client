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
    <div className="flex min-w-10 items-center justify-center gap-1 rounded-md bg-gray-secondary px-3 py-2 text-center text-sm font-thin text-foreground shadow-inner-sm">
      {icon}
      <p className="text-sm">{text}</p>
    </div>
  );
};

interface BattleModeBadgeProps {
  mode: string;
}

export { BattleModeBadge };
