import Image from "next/image";
import React from "react";
import { twMerge } from "tailwind-merge";

import { Modal } from "@/components/modal";
import { Icons } from "@/constants/icons";
import type { ICase } from "@/features/battles/types";
import { getPriceColor } from "@/utils/price-to-color";

import ItemCard from "./item-card";
import { useModal } from "@/hooks/useModal";
import { EModalType } from "@/features/modal/types";

const Cases = ({ cases, selector, currentRound }: ICasesProps) => {
  const { openModal } = useModal(EModalType.CASE_INSPECTOR);
  let cumulativeIndex = 0;

  return (
    <div className="relative flex h-24 w-[50rem] gap-0.5">
      {selector && <div className="selector" />}
      <div className="relative flex w-[352px] items-center overflow-hidden">
        <div
          className="absolute flex gap-2 transition-all duration-300"
          style={{
            transform: `translateX(-${currentRound >= 3 ? 84 * (currentRound - 1) : 0}px)`,
          }}
        >
          {cases &&
            cases.map((battleCase, index) => {
              const caseElements = Array.from({
                length: battleCase.amount ?? 0,
              }).map((_, subIndex) => {
                const isActive = cumulativeIndex + subIndex === currentRound;

                const viewCase = (crate: ICase) => {
                  openModal({
                    content: crate,
                  });
                };

                return (
                  <div
                    className={twMerge(
                      "relative flex size-20 items-center justify-center overflow-hidden rounded-md border border-gray-b bg-gray-secondary transition hover:border-gold-main",
                      isActive && "border-gold-main",
                    )}
                    key={`case-${index.toString()}-${subIndex.toString()}`}
                    onClick={() => viewCase(battleCase)}
                    role="button"
                    tabIndex={0}
                  >
                    <Image
                      src={battleCase.imageUrl}
                      className="absolute z-10"
                      alt="Cases"
                      width={200}
                      height={130}
                    />
                    <Icons.LogoGradient className="absolute size-12 text-white/20" />
                    {isActive && (
                      <div className="absolute -bottom-2 h-2 w-full rounded-md bg-gold-main blur-md"></div>
                    )}
                  </div>
                );
              });

              cumulativeIndex += battleCase.amount ?? 0;
              return caseElements;
            })}
        </div>
      </div>
    </div>
  );
};

interface ICasesProps {
  cases: ICase[];
  currentRound: number;
  selector: boolean;
}

export { Cases };
