/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Minus, Plus } from "lucide-react";
import Image from "next/image";
import { useMemo } from "react";
import { twMerge } from "tailwind-merge";
import { useShallow } from "zustand/react/shallow";

import { CaseTags } from "@/components/case-tag-selector";
import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import { useBattlesStore } from "@/features/battles/store";
import type { ICase } from "@/features/battles/types";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import { cn } from "@/lib/utils";
import { commafy } from "@/utils/commafy";
import { settings } from "@/utils/settings";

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

  const addCase = (newCrate: ICase) => {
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
        "z-5 relative flex h-[250px] pb-3 w-full flex-col items-center cursor-pointer border border-[#202430] justify-between gap-2 rounded",
        draggable && "cursor-move",
      )}
      style={{
        background: `radial-gradient(73% 54.75% at 4.67% 0%, #2B2F3E 0%, #191B22 100%)`,
      }}
    >
      <div className="relative flex flex-col items-center gap-1 size-full">
        <div className="absolute left-2 top-2">
          <CaseTags tags={content.tags} />
        </div>
        <div
          className="absolute z-10 cursor-pointer right-2 top-2"
          onClick={(e) => {
            e.stopPropagation();
            openModal({
              content: content,
              previous: "CREATE",
            });
          }}
        >
          <Icons.InfoFilled className="size-5 text-gray-extra-light" />
        </div>

        {settings.eventMode === "xmas" && (
          <Image
            src="https://cdn.csgold.bet/assets/v2/xmas/snow-center.webp"
            alt="snow"
            width={140}
            height={17}
            className="absolute -translate-x-1/2 pointer-events-none z-5 -top-2 left-1/2"
          />
        )}
        <div className="relative flex items-center justify-center size-full">
          <Image
            className="z-1 absolute h-[95px] min-w-[125px]"
            src={content.imageUrl}
            alt={content.name}
            width={500}
            height={500}
            draggable={false}
            unoptimized
          />
        </div>
        <div
          className={twMerge(
            "flex flex-col w-full items-center justify-center text-sm px-3 -mt-2",
          )}
        >
          <span className="text-sm font-bold text-white">{content.name}</span>
        </div>
        <span className="flex items-center justify-center h-10 gap-2 text-sm font-semibold leading-none text-white">
          <Icons.Coin className="size-4" />
          {commafy(content.price)}
        </span>
      </div>

      {haveAmount && (
        <div className="relative bottom-0 flex items-center justify-center w-full h-12 px-3 mt-2">
          {amount === undefined || amount <= 0 ? (
            <Button
              variant="deposit"
              className="w-full text-sm font-semibold"
              onClick={() => {
                updateAmount(amount + 1);
              }}
            >
              Add
            </Button>
          ) : (
            <div
              className={twMerge(
                "flex bg-gray-secondary w-full items-center h-10 justify-between rounded-md border shadow-gray border-gray-b/50",
                lightBg && "border-dark-secondary bg-gray-main/40",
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
                className="w-12 text-center text-white"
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
  content: ICase;
  lightBg?: boolean;
  haveAmount?: boolean;
  draggable?: boolean;
}

export { CreationCase };
