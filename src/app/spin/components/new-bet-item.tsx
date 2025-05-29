import Image from "next/image";

import { BetAnimatedNumber } from "@/components/bet-animated-number";
import { LevelArea } from "@/components/level-area";
import Pin from "@/icons/pin.svg";
import { cn } from "@/lib/utils";

import {
  ERouletteStates,
  type IRouletteBet,
  type IRouletteRound,
} from "../constants/types";

interface INewBetItem {
  bet: IRouletteBet;
  index: number;
  round: IRouletteRound;
  betsWithColor: IRouletteBet[];
  winningColor: string;
  additionalWinningColor?: string;
  color: string;
  isMe?: boolean;
}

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

const NewBetItem = ({
  bet,
  index,
  round,
  betsWithColor,
  winningColor,
  additionalWinningColor,
  color,
  isMe = false,
}: INewBetItem) => {
  const isBetWinning =
    bet.color === winningColor || bet.color === additionalWinningColor;

  return (
    <div
      className={cn(
        "flex h-12 max-h-12 w-full relative items-center justify-between bg-dark-1 px-4 py-3",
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
            "text-xs font-semibold text-light-2",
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
      <div className="flex items-center gap-1">
        {round.state === ERouletteStates.FINISHED ? (
          isBetWinning ? (
            <>
              <span className="text-sm font-semibold text-green-1">+</span>
              <span className="text-sm font-semibold text-green-1">
                <BetAnimatedNumber value={bet.amount} />
              </span>
            </>
          ) : (
            <span className="text-sm font-semibold text-light-1 opacity-30">
              <BetAnimatedNumber value={bet.amount} />
            </span>
          )
        ) : (
          <span className="text-sm font-semibold text-light-1">
            <BetAnimatedNumber value={bet.amount} />
          </span>
        )}
      </div>
    </div>
  );
};

export default NewBetItem;
