/* eslint-disable @typescript-eslint/no-explicit-any */
"use client";

import Image from "next/image";
import { useMemo } from "react";
import { useShallow } from "zustand/react/shallow";

import MinusIcon from "@/assets/icons/minus.svg";
import PlusIcon from "@/assets/icons/plus.svg";
import XIcon from "@/assets/icons/x.svg";
import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import { useBattlesStore } from "@/features/battles/store";
import type { ICase } from "@/features/battles/types";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import { commafy } from "@/utils/commafy";

const CreationCase = ({ content }: ICreationCaseProps) => {
  const { selectedCases } = useBattlesStore(useShallow((state) => state));

  const { openModal } = useModal(EModalType.CASE_INSPECTOR);

  const amount = useMemo(() => {
    return selectedCases.find((c) => c.id === content.id)?.amount ?? 0;
  }, [selectedCases, content.id]);

  const addCase = (newCrate: ICase) => {
    const newCases = [...selectedCases, newCrate];
    useBattlesStore.setState({ selectedCases: newCases });
  };

  const removeCase = () => {
    const newCases = selectedCases.filter((c) => c.id !== content.id);
    useBattlesStore.setState({ selectedCases: newCases });
  };

  const updateAmount = (newAmount: number) => {
    const newCases = selectedCases.map((battleCase) => {
      if (battleCase.id === content.id) {
        return { ...battleCase, amount: newAmount };
      }
      return battleCase;
    });
    useBattlesStore.setState({ selectedCases: newCases });
  };

  return (
    <div className="relative z-10 flex h-[270px] w-full flex-col items-center justify-center gap-3 rounded-md border border-gray-17 bg-dark-secondary transition md:w-[210px]">
      <Image
        src="/assets/v2/xmas/snow-center.webp"
        alt="snow"
        width={140}
        height={17}
        className="pointer-events-none absolute -top-2 left-1/2 z-50 -translate-x-1/2"
      />{" "}
      {amount > 0 && (
        <Button
          variant="secondary"
          size="sm-icon"
          className="absolute right-2 top-2 z-20 max-md:scale-75"
          onClick={removeCase}
        >
          <XIcon />
        </Button>
      )}
      <div
        className="relative mt-2.5 flex size-[200px] cursor-pointer items-center justify-center transition-all hover:rotate-6 hover:scale-105"
        onClick={() => {
          openModal({
            content: content,
            previous: "CREATE",
          });
        }}
      >
        <Image
          className="z-1 absolute"
          src={content.imageUrl}
          alt={content.name}
          width={240}
          height={145}
          draggable={false}
        />
      </div>
      <div className="relative bottom-0 flex flex-col items-center gap-1">
        <span className="font-semibold text-white">{content.name}</span>
        <span className="flex items-center justify-end font-semibold text-gold-main">
          <Icons.Coin className="mr-1.5 size-5" />

          {commafy(content.price)}
        </span>
      </div>
      <div className="relative bottom-0 flex h-12 items-center justify-center pb-4">
        {amount === undefined || amount <= 0 ? (
          <Button
            variant="secondary"
            className="w-32"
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
          <div className="flex rounded-md border border-gray-17 p-1">
            <Button
              variant="secondary"
              size="sm-icon"
              onClick={() => {
                updateAmount(amount !== 0 ? amount - 1 : 0);
              }}
            >
              <MinusIcon />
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
              size="sm-icon"
              variant="secondary"
              onClick={() => {
                updateAmount(amount + 1);
              }}
            >
              <PlusIcon />
            </Button>
          </div>
        )}
      </div>
    </div>
  );
};

interface ICreationCaseProps {
  content: ICase;
}

export { CreationCase };
