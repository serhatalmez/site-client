import { getVolatilityLevel } from "@/features/battles/utils";
import { cn } from "@/lib/utils";

const VolatilityDisplayer = ({
  volatility,
  className,
  showLabels = true,
}: {
  volatility: number;
  className?: string;
  showLabels?: boolean;
}) => {
  const level = getVolatilityLevel(volatility);

  return (
    <div className={cn("inline-flex w-full flex-col", className)}>
      <div className="relative flex h-1 w-full gap-0.5">
        <div
          className={cn("w-full rounded-l-lg bg-dark-2", {
            "bg-green-1": level === "L",
          })}
        />
        <div
          className={cn("w-full bg-dark-2", {
            "bg-yellow-1": level === "M",
          })}
        />
        <div
          className={cn("w-full bg-dark-2", {
            "bg-yellow-3": level === "H",
          })}
        />
        <div
          className={cn("w-full bg-dark-2 rounded-r-lg", {
            "bg-red-1": level === "E",
          })}
        />

        <div
          className="absolute -bottom-0.5 h-2 w-0.5 bg-white"
          style={{ left: `${volatility * 100}%` }}
        />
      </div>
      {showLabels && (
        <div className="mt-2 flex w-full gap-0.5 *:flex *:w-full *:items-center *:justify-center *:text-[10px] *:font-bold *:text-light-4">
          <span
            className={cn({
              "text-light-1!": level === "L",
            })}
          >
            L
          </span>
          <span
            className={cn({
              "text-light-1!": level === "M",
            })}
          >
            M
          </span>
          <span
            className={cn({
              "text-light-1!": level === "H",
            })}
          >
            H
          </span>
          <span
            className={cn({
              "text-light-1!": level === "E",
            })}
          >
            E
          </span>
        </div>
      )}
    </div>
  );
};

export default VolatilityDisplayer;
