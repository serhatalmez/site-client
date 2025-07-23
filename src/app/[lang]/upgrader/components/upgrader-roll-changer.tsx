import { Button } from "@/components/ui/button";
import Rounds from "@/icons/rounds.svg";
const UpgraderRollChanger = ({
  rollType,
  setRollType,
  odds = 0,
  disabled,
}: {
  rollType: "UNDER" | "OVER";
  setRollType: (type: "UNDER" | "OVER") => void;
  odds?: number;
  disabled: boolean;
}) => {
  return (
    <div className="flex items-center gap-2 rounded-xl border border-solid border-dark-1 bg-dark-2 p-2 pl-4 max-md:w-full max-md:justify-between">
      <div className="flex items-center gap-2">
        <div className="min-w-12 text-xs font-semibold text-light-2">
          {rollType}
        </div>
        <div className="min-w-12 text-sm font-semibold text-light-3">
          {rollType === "UNDER"
            ? isNaN(odds)
              ? "0.00%"
              : `${odds.toFixed(1)}%`
            : isNaN(odds)
              ? "0.00%"
              : `${(100 - odds).toFixed(1)}%`}
        </div>
      </div>
      <Button
        variant={"secondary"}
        size={"md-icon"}
        onClick={() => setRollType(rollType === "UNDER" ? "OVER" : "UNDER")}
        className="rounded-lg"
        disabled={disabled}
      >
        <Rounds className="size-[18px] text-light-3" />
      </Button>
    </div>
  );
};

export default UpgraderRollChanger;
