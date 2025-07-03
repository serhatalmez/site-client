import { Button } from "@/components/ui/button";
import Rounds from "@/icons/rounds.svg";
const UpgraderRollChanger = ({
  rollType,
  setRollType,
  odds = 0,
}: {
  rollType: "UNDER" | "OVER";
  setRollType: (type: "UNDER" | "OVER") => void;
  odds?: number;
}) => {
  return (
    <div className="flex items-center gap-2 rounded-xl border border-solid border-dark-1 bg-dark-2 p-2 pl-4">
      <div className="min-w-12 text-xs font-semibold text-light-2">
        {rollType}
      </div>
      <div className="min-w-12 text-sm font-semibold text-light-3">{odds}</div>
      <Button
        variant={"secondary"}
        size={"md-icon"}
        onClick={() => setRollType(rollType === "UNDER" ? "OVER" : "UNDER")}
        className="rounded-lg"
      >
        <Rounds className="size-[18px] text-light-3" />
      </Button>
    </div>
  );
};

export default UpgraderRollChanger;
