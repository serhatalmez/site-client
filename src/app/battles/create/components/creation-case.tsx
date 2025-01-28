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
import { commafy } from "@/utils/commafy";
import { settings } from "@/utils/settings";

const RISK_COLORS = {
  LOW_RISK: "text-green-500",
  MEDIUM_RISK: "text-yellow-500",
  HIGH_RISK: "text-red-500",
};

const CreationCase = ({ content, onClick, lightBg }: ICreationCaseProps) => {
  const { selectedCases } = useBattlesStore(useShallow((state) => state));

  const { openModal } = useModal(EModalType.CASE_INSPECTOR);

  const amount = useMemo(() => {
    return selectedCases.find((c) => c.id === content.id)?.amount ?? 0;
  }, [selectedCases, content.id]);

  const addCase = (newCrate: ICase) => {
    const newCases = [...selectedCases, newCrate];
    useBattlesStore.setState({ selectedCases: newCases });
  };

  const updateAmount = (newAmount: number) => {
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
      onClick={onClick}
      className={twMerge(
        "z-5 relative flex h-[290px]  pb-3 w-full flex-col items-center cursor-pointer justify-center gap-2 rounded border border-gray-secondary bg-dark-secondary transition",
        lightBg && "bg-gray-secondary border-dark-secondary",
      )}
    >
      <div className="absolute left-2 top-2">
        <CaseTags tags={content.tags} />
      </div>
      {settings.eventMode === "xmas" && (
        <Image
          src="https://cdn.csgold.bet/assets/v2/xmas/snow-center.webp"
          alt="snow"
          width={140}
          height={17}
          className="z-5 pointer-events-none absolute -top-2 left-1/2 -translate-x-1/2"
        />
      )}
      <div
        className="relative flex size-full cursor-pointer items-center justify-center transition-all hover:scale-105"
        onClick={() => {
          openModal({
            content: content,
            previous: "CREATE",
          });
        }}
      >
        <Image
          className="z-1 absolute h-[135px] min-w-[250px]"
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
          "flex flex-col w-full mt-3 items-center justify-center px-2",
          onClick ? "pb-4" : "",
        )}
      >
        <span className="text-sm font-bold text-foreground">
          {content.name}
        </span>
        <span className="flex items-center justify-center gap-0.5 text-sm text-white">
          <Icons.Coin className="size-4" />

          {commafy(content.price)}
        </span>
      </div>
      {!onClick && (
        <div className="relative bottom-0 flex h-12 w-full items-center justify-center px-3">
          {amount === undefined || amount <= 0 ? (
            <Button
              size={"sm"}
              className="h-10 w-full"
              onClick={() => {
                addCase({
                  ...content,
                  amount: 1,
                });
              }}
            >
              Add Case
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
  onClick?: () => void;
  lightBg?: boolean;
}

export { CreationCase };
