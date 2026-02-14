/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Trans } from "@lingui/react/macro";
import { Minus, Plus } from "lucide-react";
import { useMemo } from "react";
import { twMerge } from "tailwind-merge";
import { useShallow } from "zustand/react/shallow";

import { CoinDisplayer } from "@/components/coin-displayer";
import { Imgproxy } from "@/components/imgproxy";
import { Button } from "@/components/ui/button";
import VolatilityDisplayer from "@/components/volatility-displayer";
import { useBattlesStore } from "@/features/battles/store";
import type { CaseWithSkinsInterface } from "@/features/battles/types";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import Coin from "@/icons/coin.svg";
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
        `z-5 relative flex w-full min-w-0 flex-col !p-2 hover:-translate-y-[3px] transition-transform duration-300 ease-in-out
        items-center cursor-pointer bg-dark-1 justify-center rounded-xl`,
        draggable && "cursor-move",
      )}
    >
      <div className="relative flex flex-col items-center gap-4 min-w-0 w-full">
        <div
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
            className="z-1 relative size-32 -my-4"
          />
        </div>

        <div
          className={twMerge(
            "flex flex-col items-center w-full justify-center px-2 gap-1 min-w-0",
          )}
        >
          <span className="w-full truncate text-center text-sm font-semibold leading-tight text-light-4">
            {content.name}
          </span>

          <CoinDisplayer amount={content.price} />
        </div>

        <VolatilityDisplayer
          volatility={content.volatility}
          showLabels={!haveAmount}
        />
      </div>

      {haveAmount && (
        <div className="relative flex mt-4 h-8 w-full items-center justify-center min-w-0">
          {amount === undefined || amount <= 0 ? (
            <Button
              variant="default"
              className="!h-8 w-full text-sm font-semibold rounded-lg"
              onClick={() => {
                updateAmount(amount + 1);
              }}
            >
              <Trans id="case.selector.add">Add</Trans>
            </Button>
          ) : (
            <div
              className={twMerge(
                "flex bg-dark-2 w-full items-center justify-between rounded-lg !h-9 min-w-0 p-2",
              )}
            >
              <Button
                variant="link"
                onClick={() => {
                  updateAmount(amount !== 0 ? amount - 1 : 0);
                }}
              >
                <Minus />
              </Button>
              <input
                type="number"
                value={amount || 0}
                className="w-10 text-center font-bold text-white bg-transparent border-none outline-none"
                onChange={(e) => {
                  const newAmount = parseInt(e.target.value, 10);

                  if (newAmount < 0 || newAmount > 100) {
                    return;
                  }

                  if (isNaN(newAmount)) {
                    updateAmount(0);
                    return;
                  }

                  updateAmount(newAmount);
                }}
              />

              <Button
                variant="link"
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

