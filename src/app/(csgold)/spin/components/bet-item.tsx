import AnimatedNumber from "@/components/animated-number";
import DisplayUser from "@/components/display-user";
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
  isWinning,
  color,
  isMe = false,
}: {
  bet: RouletteBet;
  index: number;
  round: RouletteRound;
  betsWithColor: RouletteBet[];
  isWinning: boolean;
  color: string;
  isMe?: boolean;
}) => {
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
      <DisplayUser
        user={{
          username: bet.username,
          avatar: bet.avatar,
          currentLevel: bet.currentLevel,
          isAnon: bet.isAnon,
          role: bet.role,
        }}
        avatarSize={24}
        levelSize="sm"
        usernameClassName="text-xs"
        mobileBreak
      />
      <div className="flex items-center gap-1">
        {round.state === RouletteStatesEnum.FINISHED ? (
          isWinning ? (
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
