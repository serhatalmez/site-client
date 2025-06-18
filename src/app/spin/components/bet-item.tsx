import Image from "next/image";

import AnimatedNumber from "@/components/animated-number";
import { LevelArea } from "@/components/level-area";
import type { RouletteBet, RouletteRound } from "@/features/spin/types";
import { RouletteStatesEnum } from "@/features/spin/types";
import Pin from "@/icons/pin.svg";
import { cn } from "@/lib/utils";

const colorsToOwnBetColor: Record<string, { pin: string; bg: string }> = {
  RED: {
    pin: "text-[#60697E]",
    bg: "bg-light-5",
  },
  BLACK: {
    pin: "text-[#4A527F]",
    bg: "bg-[#2B304E]",
  },
  GOLD: {
    pin: "text-[#685A4D]",
    bg: "bg-[#37302A]",
  },
  BAIT: {
    pin: "text-[#7D4F4F]",
    bg: "bg-[#452C2C]",
  },
};

const BetItem = ({
  bet,
  index,
  round,
  betsWithColor,
  winningColor,
  additionalWinningColor,
  color,
  isMe = false,
}: {
  bet: RouletteBet;
  index: number;
  round: RouletteRound;
  betsWithColor: RouletteBet[];
  winningColor: string;
  additionalWinningColor?: string;
  color: string;
  isMe?: boolean;
}) => {
  const isBetWinning =
    bet.color === winningColor || bet.color === additionalWinningColor;

  return (
    <div
      className={cn(
        "flex h-fit lg:h-12 lg:max-h-12 max-lg:gap-2 flex-col lg:flex-row w-full relative items-center justify-between bg-dark-1 lg:px-4 p-3",
        index === betsWithColor.length - 1 && "rounded-b-lg",
        isMe && colorsToOwnBetColor[color]?.bg,
      )}
    >
      {isMe && (
        <div className="absolute -left-2 -top-2 z-[100] flex size-4 items-center justify-center">
          <Pin className={cn("size-4", colorsToOwnBetColor[color]?.pin)} />
        </div>
      )}
      <div className="flex items-center gap-2">
        <Image
          width={24}
          height={24}
          src={bet.avatar}
          className="!h-6 !w-6 rounded"
          alt="User Avatar"
        />
        <span
          className={cn(
            "text-xs font-semibold text-light-2 lg:block hidden",
            isMe && "text-light-1",
          )}
        >
          {bet.username}
        </span>
        <LevelArea
          level={bet.currentLevel.Level}
          rank={bet.currentLevel.Tier}
          role={bet.role}
          useRank={true}
          size={"sm"}
        />
      </div>
      <span
        className={cn(
          "text-xs lg:hidden font-semibold text-light-2 text-ellipsis max-w-14 overflow-hidden text-center",
          isMe && "text-light-1",
        )}
      >
        {bet.username}
      </span>
      <div className="flex items-center gap-1">
        {round.state === RouletteStatesEnum.FINISHED ? (
          isBetWinning ? (
            <>
              <span className="text-sm font-semibold text-green-1">+</span>
              <span className="text-sm font-semibold text-green-1">
                <AnimatedNumber value={bet.amount} />
              </span>
            </>
          ) : (
            <span className="text-sm font-semibold text-light-1 opacity-30">
              <AnimatedNumber value={bet.amount} />
            </span>
          )
        ) : (
          <span className="text-sm font-semibold text-light-1">
            <AnimatedNumber value={bet.amount} />
          </span>
        )}
      </div>
    </div>
  );
};

export default BetItem;
