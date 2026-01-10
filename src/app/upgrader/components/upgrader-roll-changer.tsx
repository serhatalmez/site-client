import { Trans } from "@lingui/react/macro";
import { createRef, useEffect, useState } from "react";
import toast from "react-hot-toast";

import { Button } from "@/components/ui/button";
import Rounds from "@/icons/rounds.svg";
import { calculateWager } from "@/utils/calculate-wager";

const UpgraderRollChanger = ({
  rollType,
  setRollType,
  odds = 0,
  disabled,
  setOdds,
  minBet,
  maxBet,
  skinValue,
}: {
  rollType: "UNDER" | "OVER";
  setRollType: (type: "UNDER" | "OVER") => void;
  odds?: number;
  disabled: boolean;
  setOdds: (odds: number) => void;
  minBet: number;
  maxBet: number;
  skinValue: number | null;
}) => {
  const [tempOdds, setTempOdds] = useState(odds);
  const inputRef = createRef<HTMLDivElement>();
  useEffect(() => {
    const rounded = Math.round(odds * 10000) / 100;
    const wholeNumber = Math.round(rounded);
    const diff = Math.abs(rounded - wholeNumber);
    // Round to nearest integer if within 0.04
    setTempOdds(diff <= 0.04 ? wholeNumber : rounded);
  }, [odds]);

  const correctTempOdds = (value: number) => {
    const newAmount = calculateWager(skinValue || 0, value / 100);
    if (newAmount > maxBet) {
      toast.error(
        "Invalid win percentage for this item, maximum play amount of " +
          maxBet +
          " coins exceeded.",
      );
      return true;
    }

    if (newAmount < minBet) {
      toast.error(
        "Invalid win percentage for this item, minimum play amount of " +
          minBet +
          " coins not reached.",
      );
      return true;
    }

    return false;
  };

  return (
    <>
      <div className="flex w-full flex-col gap-3">
        <div className="text-themeC-2 text-sm font-medium">
          <Trans id="upgrader.rolltype">Roll Type</Trans>
        </div>
        <div className="bg-themeC-3 flex w-full items-center justify-between gap-2 rounded-xl p-2 pl-4 max-md:justify-between">
          <div className="flex w-full items-center justify-between gap-4">
            <div className="text-themeC-2 pointer-events-none w-12 select-none text-xs font-semibold">
              {rollType === "UNDER" ? (
                <Trans id="upgrader.roll.under">UNDER</Trans>
              ) : (
                <Trans id="upgrader.roll.over">OVER</Trans>
              )}
            </div>
          </div>
          <Button
            variant={"grayNew"}
            size={"md-icon"}
            onClick={() => setRollType(rollType === "UNDER" ? "OVER" : "UNDER")}
            className="shrink-0"
            disabled={disabled}
          >
            <Rounds className="size-4" />
          </Button>
        </div>
      </div>

      <div className="flex w-full flex-col gap-3">
        <div className="text-themeC-2 text-sm font-medium">
          <Trans id="upgrader.winpercentage">Win Percentage</Trans>
        </div>
        <div className="bg-themeC-3 flex w-full items-center justify-between gap-2 rounded-xl p-2 pl-4 max-md:justify-between">
          <div className="flex w-full items-center justify-between gap-4 ">
            <div className="relative">
              <div
                ref={inputRef}
                contentEditable={!disabled}
                suppressContentEditableWarning={true}
                style={{ textAlign: "left" }}
                className="text-themeC-2 z-20 -ml-3 min-h-8 w-full min-w-[10px] whitespace-nowrap rounded-lg px-6 py-2 pl-3 text-sm font-semibold outline-none"
                onBlur={(e) => {
                  const value = e.currentTarget.textContent || "";
                  const numValue = parseFloat(value);
                  if (!isNaN(numValue)) {
                    if (numValue > 80) {
                      setTempOdds(80);
                      setOdds(0.8);
                    }

                    if (numValue < 0.01) {
                      inputRef.current!.textContent = (odds * 100).toFixed(2);
                      setTempOdds((odds * 100).toFixed(2) as unknown as number);
                      return;
                    }

                    if (correctTempOdds(numValue)) {
                      inputRef.current!.textContent = (odds * 100).toFixed(2);
                      setTempOdds((odds * 100).toFixed(2) as unknown as number);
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
                  // Remove any non-numeric characters except decimal point
                  const cleanedValue = value.replace(/[^\d.]/g, "");

                  if (cleanedValue !== value) {
                    e.currentTarget.textContent = cleanedValue;
                    // Move cursor to end
                    const range = document.createRange();
                    const sel = window.getSelection();
                    if (e.currentTarget.childNodes.length > 0) {
                      range.setStart(
                        e.currentTarget.childNodes[0],
                        cleanedValue.length,
                      );
                    } else {
                      range.setStart(e.currentTarget, 0);
                    }
                    range.collapse(true);
                    sel?.removeAllRanges();
                    sel?.addRange(range);
                  }

                  const numValue = parseFloat(cleanedValue);
                  if (!isNaN(numValue)) {
                    if (numValue > 80) {
                      e.currentTarget.textContent = "80";
                      setTempOdds(80);
                      setOdds(0.8);
                      return;
                    }
                  } else {
                    e.currentTarget.textContent = "";
                    setTempOdds(0);
                    setOdds(0);
                  }
                }}
              >
                {(() => {
                  const wholeNumber = Math.round(tempOdds);
                  const diff = Math.abs(tempOdds - wholeNumber);
                  return diff <= 0.04
                    ? wholeNumber
                    : typeof tempOdds === "number"
                      ? tempOdds.toFixed(2)
                      : tempOdds;
                })()}
              </div>
              <div className="absolute right-0 top-0 z-10 flex h-full items-center justify-end px-2">
                <span className="text-themeC-2 text-sm font-semibold">%</span>
              </div>
            </div>
          </div>
          {/* <Button
            variant={"grayNew"}
            size={"sm"}
            onClick={() => {
              if (correctTempOdds(50)) {
                return;
              }

              setOdds(0.5);
            }}
            className="bg-[#1a1f24] px-2"
            disabled={disabled}
          >
            50%
          </Button> */}
        </div>
      </div>
    </>
  );
};

export default UpgraderRollChanger;
