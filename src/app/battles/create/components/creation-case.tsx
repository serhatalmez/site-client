/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Trans } from "@lingui/react/macro";
import { Minus, Plus } from "lucide-react";
import { useMemo } from "react";
import { twMerge } from "tailwind-merge";
import { useShallow } from "zustand/react/shallow";

import { getVolatilityLevel } from "@/app/cases/utils/volatility";
import { Imgproxy } from "@/components/imgproxy";
import { Button } from "@/components/ui/button";
import { useBattlesStore } from "@/features/battles/store";
import type { CaseWithSkinsInterface } from "@/features/battles/types";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import MatchBetting from "@/icons/match-betting.svg";
import { cn } from "@/lib/utils";
import { commafy } from "@/utils/commafy";

interface CreationCaseProps {
  content: CaseWithSkinsInterface;
  haveAmount?: boolean;
  draggable?: boolean;
}

const CreationCase = ({
  content,
  haveAmount = true,
  draggable,
}: CreationCaseProps) => {
  const { selectedCases } = useBattlesStore(useShallow((state) => state));

  const { openModal } = useModal(EModalType.CASE_INSPECTOR);

  const volatility = content.volatility ?? 0;

  const volatilityLevel = getVolatilityLevel(volatility);

  const amount = useMemo(() => {
    return selectedCases.find((c) => c.id === content.id)?.amount ?? 0;
  }, [selectedCases, content.id]);

  const addCase = (newCrate: CaseWithSkinsInterface) => {
    if (!haveAmount) return;
    const newCases = [...selectedCases, newCrate];
    useBattlesStore.setState({ selectedCases: newCases });
  };

  const updateAmount = (newAmount: number) => {
    if (!haveAmount) return;
    if (newAmount === 0) {
      const newCases = selectedCases.filter(
        (battleCase) => battleCase.id !== content.id,
      );
      useBattlesStore.setState({ selectedCases: newCases });
      return;
    }

    const newCases = selectedCases.map((battleCase) => {
      if (battleCase.id === content.id) {
        return { ...battleCase, amount: newAmount };
      }
      return battleCase;
    });

    useBattlesStore.setState({ selectedCases: newCases });
  };

  return (
    <div
      onClick={() => {
        if (amount === undefined || amount <= 0) {
          addCase({
            ...content,
            amount: 1,
          });
        }
      }}
      className={cn(
        `z-5 relative flex w-full sm:w-full md:w-full flex-col overflow-hidden hover:-translate-y-[3px] transition-transform duration-300 ease-in-out
        items-center cursor-pointer bg-themeC-4 justify-center rounded-lg`,
        draggable && "cursor-move",
      )}
    >
      {/* <div className="absolute bg-red-1 opacity-100 blur-2xl size-12 translate-x-1/2 -translate-y-1/2 rounded-full mb-12 -ml-8" /> */}
      <div className="relative flex size-full flex-col items-center pb-4">
        <div
          className="pb-6"
          onClick={(e) => {
            if (!haveAmount) return;

            e.stopPropagation();
            e.preventDefault();
            openModal({
              content: content,
              previous: "CREATE",
            });
          }}
        >
          <Imgproxy
            id={`case-${content.id}`}
            src={content.imageUrl}
            alt={content.name}
            className="z-1 relative scale-110"
            pictureClassName="py-6"
          />
        </div>

        <div
          className={twMerge(
            "flex flex-col w-full items-center justify-center px-3",
          )}
        >
          <span className="max-w-full truncate text-center text-sm font-medium leading-tight text-light-2">
            {content.name}
          </span>
          <span className="mt-3 flex items-center justify-center gap-1.5 text-base font-bold leading-none text-white">
            <MatchBetting className="size-[18px]" />
            {commafy(content.price)}
          </span>

          <div className="mt-4 flex w-full flex-col">
            <div className="relative flex h-1 w-full gap-0.5">
              <div
                className={cn("w-full rounded-l-lg bg-themeC-3", {
                  "bg-green-1": volatilityLevel === "L",
                })}
              />
              <div
                className={cn("w-full bg-themeC-3", {
                  "bg-yellow-1": volatilityLevel === "M",
                })}
              />
              <div
                className={cn("w-full bg-themeC-3", {
                  "bg-yellow-3": volatilityLevel === "H",
                })}
              />
              <div
                className={cn("w-full bg-themeC-3 rounded-r-lg", {
                  "bg-red-1": volatilityLevel === "E",
                })}
              />

              <div
                className="absolute -bottom-0.5 h-2 w-0.5 bg-white"
                style={{ left: `${volatility * 100}%` }}
              />
            </div>
            <div className="mt-2 flex w-full gap-1 *:flex *:w-full *:items-center *:justify-center *:text-[10px] *:font-bold *:text-[#383C44]">
              <span
                className={cn({
                  "!text-light-1": volatilityLevel === "L",
                })}
              >
                L
              </span>
              <span
                className={cn({
                  "!text-light-1": volatilityLevel === "M",
                })}
              >
                M
              </span>
              <span
                className={cn({
                  "!text-light-1": volatilityLevel === "H",
                })}
              >
                H
              </span>
              <span
                className={cn({
                  "!text-light-1": volatilityLevel === "E",
                })}
              >
                E
              </span>
            </div>
          </div>
        </div>
      </div>

      {haveAmount && (
        <div className="relative flex h-8 w-full items-center justify-center px-2 pb-6 pt-2">
          {amount === undefined || amount <= 0 ? (
            <Button
              variant="green"
              className="!h-8 w-full text-sm font-semibold"
              onClick={() => {
                updateAmount(amount + 1);
              }}
            >
              <Trans id="case.selector.add">Add</Trans>
            </Button>
          ) : (
            <div
              className={twMerge(
                "flex bg-dark-2 w-full items-center justify-between rounded !h-9",
              )}
            >
              <Button
                variant="ghost"
                size="sm-icon"
                onClick={() => {
                  updateAmount(amount !== 0 ? amount - 1 : 0);
                }}
              >
                <Minus />
              </Button>
              <input
                type="number"
                value={amount}
                className="w-12 text-center font-bold text-white"
                onChange={(e) => {
                  const newAmount = parseInt(e.target.value, 10);

                  if (newAmount < 0 || newAmount > 100) {
                    return;
                  }

                  updateAmount(newAmount);
                }}
              />

              <Button
                variant="ghost"
                size="sm-icon"
                onClick={() => {
                  updateAmount(amount + 1);
                }}
              >
                <Plus />
              </Button>
            </div>
          )}
        </div>
      )}
    </div>
  );
};

export { CreationCase };

