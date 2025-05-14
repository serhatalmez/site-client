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
  isMe?: boolean;
}

const NewMobileBetItem = ({
  bet,
  index,
  round,
  betsWithColor,
  winningColor,
  isMe = false,
}: INewBetItem) => {
  return (
    <div
      className={cn(
        "flex h-fit w-full flex-col gap-2 relative items-center justify-between bg-dark-1 p-3",
        index === betsWithColor.length - 1 && "rounded-b-lg",
        isMe && "bg-light-4",
      )}
    >
      {isMe && (
        <div className="absolute -left-2 -top-2 z-[100] flex size-4 items-center justify-center">
          <Pin className="size-4 text-[#60697E]" />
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
          "text-xs font-semibold text-light-2 text-ellipsis max-w-14 overflow-hidden text-center",
          isMe && "text-light-1",
        )}
      >
        {bet.username}
      </span>
      <div className="flex items-center gap-1">
        {round.state === ERouletteStates.FINISHED ? (
          bet.color === winningColor ? (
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

export default NewMobileBetItem;
