import { Trans } from "@lingui/react/macro";
import { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import Rounds from "@/icons/rounds.svg";

const UpgraderRollChanger = ({
  rollType,
  setRollType,
  odds = 0,
  disabled,
  setOdds,
}: {
  rollType: "UNDER" | "OVER";
  setRollType: (type: "UNDER" | "OVER") => void;
  odds?: number;
  disabled: boolean;
  setOdds: (odds: number) => void;
}) => {
  const [tempOdds, setTempOdds] = useState(odds);

  useEffect(() => {
    const rounded = Math.round(odds * 10000) / 100;
    setTempOdds(rounded);
  }, [odds]);

  return (
    <div className="flex items-center justify-between gap-2 rounded-xl border border-solid border-dark-1 bg-dark-2 p-2 pl-4 max-md:w-full max-md:justify-between">
      <div className="flex items-center gap-4">
        <div className="w-fit text-xs font-semibold text-light-2">
          {rollType === "UNDER" ? (
            <Trans id="upgrader.roll.under">UNDER</Trans>
          ) : (
            <Trans id="upgrader.roll.over">OVER</Trans>
          )}
        </div>
        <div className="relative w-[72px]">
          <Input
            type="number"
            value={tempOdds}
            onChange={(e) => {
              setTempOdds(Number(e.target.value));
            }}
            variant={"transparent"}
            // only use setOdds when pressed enter
            onBlur={() => {
              setOdds(tempOdds / 100);
            }}
            className="w-full px-2 text-sm font-semibold text-light-3"
          />
          <div className="absolute -right-0.5 top-0 flex h-full items-center justify-end px-2">
            <span className="text-xs font-semibold text-light-2">%</span>
          </div>
        </div>
      </div>
      <Button
        variant={"secondary"}
        size={"md-icon"}
        onClick={() => setRollType(rollType === "UNDER" ? "OVER" : "UNDER")}
        className="rounded-lg"
        disabled={disabled}
      >
        <Rounds className="size-4 text-light-3" />
      </Button>
    </div>
  );
};

export default UpgraderRollChanger;
