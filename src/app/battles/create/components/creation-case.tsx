/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Minus, Plus } from "lucide-react";
import Image from "next/image";
import { useMemo } from "react";
import { twMerge } from "tailwind-merge";
import { useShallow } from "zustand/react/shallow";

import { CaseTags } from "@/components/case-tag-selector";
import { Button } from "@/components/ui/button";
import { useBattlesStore } from "@/features/battles/store";
import type { CaseWithSkinsInterface } from "@/features/battles/types";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import Coin from "@/icons/coin.svg";
import InfoFilled from "@/icons/info_filled.svg";
import { cn } from "@/lib/utils";
import { commafy } from "@/utils/commafy";

const CreationCase = ({
  content,
  lightBg,
  haveAmount = true,
  draggable,
}: ICreationCaseProps) => {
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
        `z-5 relative flex w-full sm:w-full h-[219px] md:w-full gap-2 flex-col 
        items-center cursor-pointer border border-[#202430] justify-center rounded`,
        draggable && "cursor-move",
      )}
      style={{
        background: `radial-gradient(73% 54.75% at 4.67% 0%, #2B2F3E 0%, #191B22 100%)`,
      }}
    >
      <div className="relative flex size-full flex-col items-center">
        <div className="absolute left-2 top-2">
          <CaseTags tags={content.tags} />
        </div>
        <div
          className="absolute right-2 top-2 z-10 cursor-pointer"
          onClick={(e) => {
            e.stopPropagation();
            e.preventDefault();
            openModal({
              content: content,
              previous: "CREATE",
            });
          }}
        >
          <InfoFilled className="size-5 text-light-5" />
        </div>

        <div
          onContextMenu={(e) => {
            e.preventDefault();
            e.stopPropagation();
          }}
          className="relative flex size-full items-center justify-center pt-4"
        >
          <Image
            className="z-1 absolute"
            src={content.imageUrl}
            alt={content.name}
            width={302}
            height={170}
            draggable={false}
            unoptimized
            loading="eager"
          />
        </div>
        <div
          className={twMerge(
            "flex flex-col w-full items-center justify-center text-sm px-3 mt-4",
          )}
        >
          <span className="text-balance text-center text-sm font-bold text-white">
            {content.name}
          </span>
          <span className="flex h-[34px] items-center justify-center gap-2 text-sm font-semibold leading-none text-white">
            <Coin className="size-4" />
            {commafy(content.price)}
          </span>
        </div>
      </div>

      {haveAmount && (
        <div className="relative  mb-2 flex h-[34px] w-full items-center justify-center px-2">
          {amount === undefined || amount <= 0 ? (
            <Button
              variant="green"
              className="h-[34px] w-full text-sm font-semibold"
              onClick={() => {
                updateAmount(amount + 1);
              }}
            >
              Add
            </Button>
          ) : (
            <div
              className={twMerge(
                "flex bg-dark-1 w-full items-center h-[34px] justify-between rounded-md border shadow-gray border-gray-b/50",
                lightBg && "border-dark-2 bg-dark-4/40",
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
                // className="w-12 text-center font-bold text-white border border-light-5/30 rounded-xl
                // bg-[linear-gradient(90deg,rgba(49,54,67,0.3)_0%,rgba(255,255,255,0)_50%,rgba(49,54,67,0.3)_100%)]"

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

interface ICreationCaseProps {
  content: CaseWithSkinsInterface;
  lightBg?: boolean;
  haveAmount?: boolean;
  draggable?: boolean;
}

export { CreationCase };
