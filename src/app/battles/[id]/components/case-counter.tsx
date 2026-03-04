import { useMemo } from "react";

import { useDeviceSize } from "@/features/app/hooks/useMobile";
import { cn } from "@/lib/utils";

interface CaseCounterProps {
  totalRounds: number | null;
  currentRound: number;
  className?: string;
}

const CaseCounter: React.FC<CaseCounterProps> = ({
  totalRounds,
  currentRound,
  className,
}) => {
  const { isMobile } = useDeviceSize();

  const windowSize = useMemo(() => {
    if (isMobile) return 3;
    return 5;
  }, [isMobile]);

  const halfWindow = Math.floor(windowSize / 2);
  let start = Math.max(0, currentRound - halfWindow);
  let end = start + windowSize;

  if (totalRounds === null) return null;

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
      className={cn(
        "relative justify-center flex w-full overflow-hidden pointer-events-none",
        className,
      )}
    >
      <div className="flex items-center transition-all duration-300 ease-in-out">
        {visibleRounds.map((index, realIndex) => (
          <div className="flex items-center" key={index}>
            <div
              className={cn("h-0.5 w-3 bg-dark-1", index === start && "hidden")}
            ></div>
            <div
              key={"case-count-" + index}
              className={cn(
                "bg-dark-1 text-light-4 size-6 md:size-[30px] rounded-sm flex items-center justify-center text-xs font-bold",
                index === currentRound && "bg-light-4 text-light-1",
              )}
            >
              {realIndex === visibleRounds.length - 1 && end !== totalRounds
                ? `+${totalRounds - end}`
                : index + 1}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default CaseCounter;
