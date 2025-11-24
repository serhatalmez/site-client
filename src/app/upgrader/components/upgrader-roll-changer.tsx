import { Trans } from "@lingui/react/macro";
import { createRef, useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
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
  const inputRef = createRef<HTMLDivElement>();
  useEffect(() => {
    const rounded = Math.round(odds * 10000) / 100;
    setTempOdds(rounded);
  }, [odds]);

  return (
    <>
      <div className="flex w-full flex-col gap-3">
        <div className="text-sm font-medium text-light-2">
          <Trans id="upgrader.rolltype">Roll Type</Trans>
        </div>
        <div className="flex w-full items-center justify-between gap-2 rounded-xl bg-dark-1 p-2 pl-4 max-md:justify-between">
          <div className="flex w-full items-center justify-between gap-4">
            <div className="pointer-events-none w-12 select-none text-xs font-semibold text-light-2">
              {rollType === "UNDER" ? (
                <Trans id="upgrader.roll.under">UNDER</Trans>
              ) : (
                <Trans id="upgrader.roll.over">OVER</Trans>
              )}
            </div>
          </div>
          <Button
            variant={"secondary"}
            size={"md-icon"}
            onClick={() => setRollType(rollType === "UNDER" ? "OVER" : "UNDER")}
            className="shrink-0"
            disabled={disabled}
          >
            <Rounds className="size-4 text-light-3" />
          </Button>
        </div>
      </div>

      <div className="flex w-full flex-col gap-3">
        <div className="text-sm font-medium text-light-2">
          <Trans id="upgrader.winpercentage">Win Percentage</Trans>
        </div>
        <div className="flex w-full items-center justify-between gap-2 rounded-xl bg-dark-1 p-2 pl-4 max-md:justify-between">
          <div className="flex w-full items-center justify-between gap-4">
            <div className="relative">
              <div
                ref={inputRef}
                contentEditable
                suppressContentEditableWarning={true}
                style={{ textAlign: "left" }}
                className="min-h-8 w-full rounded-lg px-6 py-2 pl-0 text-sm font-semibold text-light-3 outline-none"
                onBlur={(e) => {
                  const value = e.currentTarget.textContent || "";
                  const numValue = parseFloat(value);
                  if (!isNaN(numValue)) {
                    if (numValue > 80) {
                      setTempOdds(80);
                      setOdds(0.8);
                    }

                    if (numValue < 0.01) {
                      inputRef.current!.textContent = odds.toFixed(2);
                      setTempOdds((odds * 100).toFixed(2) as unknown as number);
                      setOdds(odds);
                      return;
                    }

                    setTempOdds(numValue);
                    setOdds(numValue / 100);
                  } else {
                    setTempOdds((odds * 100).toFixed(2) as unknown as number);
                    setOdds(odds);
                  }
                }}
                onInput={(e) => {
                  const value = e.currentTarget.textContent || "";
                  const numValue = parseFloat(value);
                  if (!isNaN(numValue)) {
                    if (numValue > 80) {
                      inputRef.current!.textContent = "80";
                      setTempOdds(80);
                      setOdds(0.8);
                      return;
                    }
                  }
                }}
              >
                {tempOdds}
              </div>
              <div className="absolute right-0 top-0 flex h-full items-center justify-end px-2">
                <span className="text-sm font-semibold text-light-3">%</span>
              </div>
            </div>
          </div>
          <Button
            variant={"ghost"}
            size={"sm"}
            onClick={() => setOdds(0.2)}
            className="bg-dark-2 px-2"
            disabled={disabled}
          >
            20%
          </Button>
        </div>
      </div>
    </>
  );
};

export default UpgraderRollChanger;
