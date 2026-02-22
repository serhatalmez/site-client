import AnimatedNumber from "@/components/animated-number";
import { CoinDisplayer } from "@/components/coin-displayer";
import DisplayUser from "@/components/display-user";
import type { RouletteBet, RouletteRound } from "@/features/spin/types";
import { RouletteStatesEnum } from "@/features/spin/types";
import Pin from "@/icons/pin.svg";
import { cn } from "@/lib/utils";

const colorsToOwnBetColor: Record<string, { bg: string }> = {
  RED: {
    bg: "bg-[#2B304E]",
  },
  BLACK: {
    bg: "bg-[#30363A]",
  },
  GOLD: {
    bg: "bg-[#2F5749]",
  },
  BAIT: {
    bg: "bg-[#292141]",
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
        <span
          className={cn("text-sm font-semibold text-green-1 hidden", {
            block: round.state === RouletteStatesEnum.FINISHED && isWinning,
          })}
        >
          +
        </span>

        <span
          className={cn("text-sm font-semibold text-light-1", {
            "text-green-1":
              round.state === RouletteStatesEnum.FINISHED && isWinning,
            "opacity-30":
              round.state === RouletteStatesEnum.FINISHED && !isWinning,
          })}
        >
          <CoinDisplayer amount={bet.amount} animate size={"sm"} />
        </span>
      </div>
    </div>
  );
};

export default BetItem;
