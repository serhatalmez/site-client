import React from "react";
import { useShallow } from "zustand/react/shallow";

import { getBetsWithColor } from "@/app/spin/components/helpers/utils";
import AnimatedNumber from "@/components/animated-number";
import { useAppStore } from "@/features/app/store";
import type {
  RouletteBet,
  RouletteColorsEnum,
  RouletteRound,
} from "@/features/spin/types";
import { RouletteStatesEnum } from "@/features/spin/types";
import { cn } from "@/lib/utils";

import BetItem from "./bet-item";

function BetListItem({
  color,
  round,
  winningColor,
  additionalWinningColor,
  index,
}: {
  color: RouletteColorsEnum;
  round: RouletteRound;
  winningColor: string;
  additionalWinningColor?: string;
  index?: number;
}) {
  const { me } = useAppStore(useShallow((state) => ({ me: state.me })));
  const [betsWithColor, setBetsWithColor] = React.useState(
    getBetsWithColor(color, round),
  );

  React.useEffect(() => {
    setBetsWithColor(getBetsWithColor(color, round));
  }, [color, round]);

  const isWinningColor =
    winningColor === color || additionalWinningColor === color;

  return (
    <div className="flex h-fit w-full flex-col items-start rounded-lg p-0">
      <div
        className={cn(
          "z-20 flex h-16 lg:h-12 flex-col justify-center lg:flex-row w-full items-center lg:justify-between gap-3 rounded-lg border border-b-0 border-dark-1 bg-dark-2 p-4",
          betsWithColor.length > 0 && "rounded-b-none",
          index === 0 && "max-lg:rounded-tl-lg",
          index === 3 && "max-lg:rounded-tr-lg",
          index === 0 && betsWithColor.length === 0 && "max-lg:rounded-bl-lg",
          index === 3 && betsWithColor.length === 0 && "max-lg:rounded-br-lg",
        )}
      >
        <div className="text-nowrap text-[10px] font-semibold text-light-5 lg:text-xs">
          {betsWithColor.length} Players
        </div>
        <div className="flex items-center gap-1">
          <span
            className={cn(
              "text-sm flex items-center font-semibold text-light-1",
              round.state === RouletteStatesEnum.FINISHED &&
                isWinningColor &&
                "text-green-1",
              round.state === RouletteStatesEnum.FINISHED &&
                !isWinningColor &&
                "opacity-30",
            )}
          >
            <AnimatedNumber
              className="gap-1"
              value={
                betsWithColor.reduce((acc, bet) => acc + bet.amount, 0) || 0
              }
              showCoins
            />
          </span>
        </div>
      </div>
      <div className="-mt-0.5 flex h-fit w-full flex-col items-start gap-px rounded-b-lg border-dark-1 bg-dark-2 p-0">
        {betsWithColor.some((bet) => bet.id === me?.id) && (
          <BetItem
            color={color}
            key={`bet-${me?.id}`}
            bet={betsWithColor.find((bet) => bet.id === me?.id) as RouletteBet}
            index={0}
            round={round}
            betsWithColor={betsWithColor}
            winningColor={winningColor}
            additionalWinningColor={additionalWinningColor}
            isMe={true}
          />
        )}
        {betsWithColor.map((bet, index) => (
          <>
            {bet.id !== me?.id && (
              <BetItem
                color={color}
                key={`bet-${bet.id}`}
                bet={bet}
                index={index}
                round={round}
                betsWithColor={betsWithColor}
                additionalWinningColor={additionalWinningColor}
                winningColor={winningColor}
              />
            )}
          </>
        ))}
      </div>
    </div>
  );
}

export default BetListItem;
