import React from "react";
import { useShallow } from "zustand/react/shallow";

import { getBetsWithColor } from "@/app/spin/components/helpers/utils";
import type {
  ERouletteColors,
  IRouletteBet,
  IRouletteRound,
} from "@/app/spin/constants/types";
import { ERouletteStates } from "@/app/spin/constants/types";
import { BetAnimatedNumber } from "@/components/bet-animated-number";
import { useAppStore } from "@/features/app/store";
import Coin from "@/icons/coin.svg";
import { cn } from "@/lib/utils";

import NewMobileBetItem from "./new-mobile-bet-item";
function MobileBetListItem({
  color,
  round,
  winningColor,
  additionalWinningColor,
  index,
}: {
  color: ERouletteColors;
  round: IRouletteRound;
  winningColor: string;
  additionalWinningColor?: string;
  index: number;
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
    <div className="flex h-fit w-1/4 flex-col items-start rounded-lg p-0">
      <div
        className={cn(
          "z-20 flex h-16 w-full items-center justify-center flex-col gap-3 border border-dark-1 bg-dark-2 p-3",
          betsWithColor.length > 0 && "rounded-b-none",
          index === 0 && "rounded-tl-lg",
          index === 3 && "rounded-tr-lg",
          index === 0 && betsWithColor.length === 0 && "rounded-bl-lg",
          index === 3 && betsWithColor.length === 0 && "rounded-br-lg",
        )}
      >
        <div className="text-[10px] font-semibold text-light-5">
          {betsWithColor.length} Players
        </div>
        <div className="flex items-center gap-1">
          <Coin />
          <span
            className={cn(
              "text-xs font-semibold text-light-1",
              round.state === ERouletteStates.FINISHED &&
                isWinningColor &&
                "text-green-1",

              round.state === ERouletteStates.FINISHED &&
                !isWinningColor &&
                "opacity-30",
            )}
          >
            <BetAnimatedNumber
              value={
                betsWithColor.reduce((acc, bet) => acc + bet.amount, 0) || 0
              }
            />
          </span>
        </div>
      </div>
      <div className="-mt-0.5 flex h-fit w-full flex-col items-start gap-px rounded-b-lg border-dark-1 bg-dark-2 p-0">
        {betsWithColor.some((bet) => bet.id === me?.id) && (
          <NewMobileBetItem
            key={`bet-${me?.id}`}
            bet={betsWithColor.find((bet) => bet.id === me?.id) as IRouletteBet}
            index={0}
            round={round}
            betsWithColor={betsWithColor}
            winningColor={winningColor}
            isMe={true}
          />
        )}
        {betsWithColor.map((bet, index) => (
          <React.Fragment key={index}>
            {bet.id !== me?.id && (
              <NewMobileBetItem
                key={`bet-${bet.id}`}
                bet={bet}
                index={index}
                round={round}
                betsWithColor={betsWithColor}
                winningColor={winningColor}
              />
            )}
          </React.Fragment>
        ))}
      </div>
    </div>
  );
}

export default MobileBetListItem;
