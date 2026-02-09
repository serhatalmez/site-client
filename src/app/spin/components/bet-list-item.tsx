import { Trans } from "@lingui/react/macro";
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
import { CoinDisplayer } from "@/components/coin-displayer";

function BetListItem({
  color,
  round,
  isWinning,
  index,
}: {
  color: RouletteColorsEnum;
  round: RouletteRound;
  isWinning: boolean;
  index?: number;
}) {
  const { me } = useAppStore(useShallow((state) => ({ me: state.me })));
  const [betsWithColor, setBetsWithColor] = React.useState(
    getBetsWithColor(color, round),
  );

  React.useEffect(() => {
    setBetsWithColor(getBetsWithColor(color, round));
  }, [color, round]);

  return (
    <div className="flex h-fit w-full flex-col items-start rounded-lg p-0">
      <div
        className={cn(
          "z-20 flex h-16 lg:h-12 flex-col justify-center lg:flex-row w-full items-center lg:justify-between gap-3 rounded-lg bg-[#181D22] p-4",
          betsWithColor.length > 0 && "rounded-b-none",
          index === 0 && "max-lg:rounded-tl-lg",
          index === 3 && "max-lg:rounded-tr-lg",
          index === 0 && betsWithColor.length === 0 && "max-lg:rounded-bl-lg",
          index === 3 && betsWithColor.length === 0 && "max-lg:rounded-br-lg",
        )}
      >
        <div className="text-nowrap font-medium text-light-3 lg:text-xs">
          {betsWithColor.length} <Trans id="spin.players_count">Players</Trans>
        </div>
        <div className="flex items-center gap-1">
          <span
            className={cn(
              "text-sm flex items-center font-semibold text-light-1",
              round.state === RouletteStatesEnum.FINISHED &&
                isWinning &&
                "text-green-1",
              round.state === RouletteStatesEnum.FINISHED &&
                !isWinning &&
                "opacity-30",
            )}
          >
            <CoinDisplayer
              amount={
                betsWithColor.reduce((acc, bet) => acc + bet.amount, 0) || 0
              }
              animate
              size={"sm"}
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
            isWinning={isWinning}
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
                isWinning={isWinning}
              />
            )}
          </>
        ))}
      </div>
    </div>
  );
}

export default BetListItem;
