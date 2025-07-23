import type { BattleStates } from "@/features/battles/constants";
import { cn } from "@/lib/utils";

interface ECaseCounterProps {
  totalRounds: number | null;
  currentBattleState: BattleStates;
  currentRound: number;
  className?: string;
}

const CaseCounter: React.FC<ECaseCounterProps> = ({
  totalRounds,
  currentBattleState,
  currentRound,
  className,
}) => {
  if (totalRounds === null) return null;

  const windowSize = 7;
  const halfWindow = Math.floor(windowSize / 2);
  let start = Math.max(0, currentRound - halfWindow);
  let end = start + windowSize;

  if (end > totalRounds) {
    end = totalRounds;
    start = Math.max(0, end - windowSize);
  }

  const visibleRounds = Array.from(
    { length: end - start },
    (_, i) => start + i,
  );

  return (
    <div
      className={cn("relative mx-auto w-[333px] overflow-hidden", className)}
    >
      <div
        className="flex items-center transition-all duration-300 ease-in-out"
        style={{
          transform: `translateX(calc(150px - ${(currentRound - start + 0.5) * 32}px))`,
        }}
      >
        {visibleRounds.map((index) => (
          <div className="flex items-center" key={index}>
            <div
              className={cn("h-px w-3 bg-dark-1", index === start && "hidden")}
            ></div>
            <div
              key={"case-count-" + index}
              className={cn(
                "bg-dark-1 text-light-3 rounded size-5 flex items-center justify-center text-xs font-bold",
                index === currentRound && "bg-light-3 text-light-1",
              )}
            >
              {index + 1}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CaseCounter;
