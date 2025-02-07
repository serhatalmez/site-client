import type { EBattleMode } from "@/features/battles/constants";
import { BattleModeIcons, BattleModeTexts } from "@/features/battles/constants";

const BattleModeBadge = ({ mode }: BattleModeBadgeProps) => {
  const Icon = BattleModeIcons[mode];
  const text = BattleModeTexts[mode];

  return (
    <div className="flex min-w-10 items-center justify-center gap-2 rounded bg-gray-secondary px-3 py-2 text-center text-foreground shadow-gray">
      <Icon className="size-3" />
      <p className="text-sm">{text}</p>
    </div>
  );
};

interface BattleModeBadgeProps {
  mode: EBattleMode;
}

export { BattleModeBadge };
