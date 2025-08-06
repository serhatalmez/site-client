/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import { Trans } from "@lingui/react/macro";
import { Minus, Plus } from "lucide-react";
import Image from "next/image";
import { useMemo } from "react";
import { twMerge } from "tailwind-merge";
import { useShallow } from "zustand/react/shallow";

import { Button } from "@/components/ui/button";
import { CASE_TAGS } from "@/features/battles/constants";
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
        `z-5 relative flex w-full sm:w-full md:w-full flex-col hover:-translate-y-[3px] transition-transform duration-300 ease-in-out
        items-center cursor-pointer border border-dark-1 justify-center rounded-md bg-gradient-to-t from-[#1F2332] to-[#181A22]`,
        draggable && "cursor-move",
      )}
    >
      <div className="absolute left-2 top-2 grid auto-cols-auto grid-flow-col gap-1">
        {Object.entries(CASE_TAGS)
          .filter(([key]) =>
            content.tags.includes(key as keyof typeof CASE_TAGS),
          )
          .map(([index, tag]) => (
            <div
              key={index}
              className={twMerge(
                "rounded-full text-[10px] flex items-center justify-center px-2 py-1 font-medium",
              )}
              style={{
                background: tag.colors.background,
                color: tag.colors.text,
              }}
            >
              {tag.label}
            </div>
          ))}
      </div>
      <div className="relative flex size-full flex-col items-center pb-6">
        {haveAmount && (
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
        )}

        <div
          onContextMenu={(e) => {
            e.preventDefault();
            e.stopPropagation();
          }}
          className="relative flex size-full items-center justify-center py-6 "
        >
          <Image
            className="z-1 relative scale-110"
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
            "flex flex-col w-full items-center justify-center px-3 gap-4",
          )}
        >
          <span className="max-w-full truncate text-nowrap text-center text-sm font-medium text-light-2">
            {content.name}
          </span>
          <span className="flex items-center justify-center gap-2 text-sm font-semibold leading-none text-white">
            <Coin className="size-4" />
            {commafy(content.price)}
          </span>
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

interface CreationCaseProps {
  content: CaseWithSkinsInterface;
  haveAmount?: boolean;
  draggable?: boolean;
}

export { CreationCase };
