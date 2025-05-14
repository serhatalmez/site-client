import React from "react";

import type {
  ERouletteColors,
  IRouletteRound,
} from "@/app/spin/constants/types";
import { ERouletteStates } from "@/app/spin/constants/types";
import { BetAnimatedNumber } from "@/components/bet-animated-number";
import { BetItem } from "@/components/bet-item";
import Coin from "@/icons/coin.svg";
import { cn } from "@/lib/utils";
import { numberToColor } from "@/utils/number-to-color";

import { calculateColorTotalAmount, getBetsWithColor } from "./helpers/utils";

function DesktopBetListItem({
  color,
  round,
  winningColor,
}: {
  color: ERouletteColors;
  round: IRouletteRound;
  winningColor: string;
}) {
  const [betsWithColor, setBetsWithColor] = React.useState(
    getBetsWithColor(color, round),
  );

  React.useEffect(() => {
    setBetsWithColor(getBetsWithColor(color, round));
  }, [color, round]);

  return (
    <div
      className="mt-4 w-full rounded-md border border-dark-1 bg-dark-2 p-3"
      key={`bets-container-${color}`}
    >
      <div
        className={cn(
          "flex w-full items-center justify-between text-sm",
          getBetsWithColor(color, round).length > 0 &&
            "border-b border-dashed border-white/10 pb-2",
        )}
      >
        <div className="flex items-center justify-between gap-2">
          <span className="text-right text-white">
            {getBetsWithColor(color, round).length}
            &nbsp; Users
          </span>
        </div>
        <div className="flex items-center gap-1">
          <span className="text-white">
            <BetAnimatedNumber
              value={calculateColorTotalAmount(color, winningColor, round)}
            />
          </span>
          <Coin className="size-4" />
        </div>
      </div>

      <div
        className={cn(
          "bets flex flex-col gap-2",
          getBetsWithColor(color, round).length > 0 && "mt-2",
        )}
      >
        {getBetsWithColor(color, round).map((bet) => (
          <BetItem
            key={`bet-${color}-${bet.id}`}
            bet={bet}
            finalized={round.state === ERouletteStates.FINISHED}
            blink={round.state === ERouletteStates.FINISHED}
            multiplier={
              color.toUpperCase() === "GOLD"
                ? 14
                : color.toUpperCase() === "BAIT"
                  ? 7
                  : 2
            }
            won={
              round.state === ERouletteStates.FINISHED
                ? numberToColor(round.result || 0).toUpperCase() ===
                  color.toUpperCase()
                : false
            }
          />
        ))}
      </div>
    </div>
  );
}
