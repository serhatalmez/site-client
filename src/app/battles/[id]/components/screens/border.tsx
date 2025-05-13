import React, { useMemo } from "react";

import { EBattleMode } from "@/features/battles/constants";
import Arrow from "@/icons/arrow.svg";
import { cn } from "@/lib/utils";

function BattlesBorder({
  battleMode,
  isTie,
}: {
  battleMode: EBattleMode;
  isTie: boolean;
}) {
  const gradientBorderColor = useMemo(() => {
    switch (battleMode) {
      case EBattleMode.GROUP:
        return "bg-battle-border-green";
      case EBattleMode.TERMINAL:
        return "bg-battle-border-red";

      default:
        return "bg-battle-border-yellow";
    }
  }, [battleMode]);

  const selectorColor = useMemo(() => {
    switch (battleMode) {
      case EBattleMode.GROUP:
        return "text-green-2";
      case EBattleMode.TERMINAL:
        return "text-red-1 ";
      default:
        return "text-yellow-2";
    }
  }, [battleMode]);

  return (
    <div
      className={cn(
        "relative flex size-full items-center rounded-2xl p-[2px]",
        gradientBorderColor,
      )}
    >
      {!isTie && (
        <>
          <Arrow className="absolute left-[-14px] z-50 h-auto w-12 text-dark-4" />
          <Arrow className="absolute right-[-14px] z-50 h-auto w-12 rotate-180 text-dark-4" />
          <Arrow
            className={cn(
              "absolute -left-[13px] z-50 h-auto w-9 text-green-2",
              selectorColor,
            )}
          />
          <Arrow
            className={cn(
              "absolute -right-[13px] z-50 h-auto w-9 rotate-180 text-green-2",
              selectorColor,
            )}
          />
        </>
      )}

      <div className="size-full rounded-2xl bg-dark-4"></div>
    </div>
  );
}

export default BattlesBorder;
