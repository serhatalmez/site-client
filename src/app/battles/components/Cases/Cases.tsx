// import "@/app/battles/components/Cases/Cases.scss";
import { motion } from "framer-motion";
import Image from "next/image";
import React from "react";

import { useModalContext } from "@/contexts/ModalContext";
import { EModalType } from "@/contexts/ModalContext/constants";
import type { ICase } from "@/features/battles/types";
import { Icons } from "@/constants/icons";
import { twMerge } from "tailwind-merge";

const Cases = ({ cases, selector, currentRound }: ICasesProps) => {
  const { toggleModal } = useModalContext();

  let cumulativeIndex = 0;

  const viewCase = (crate: ICase) => {
    toggleModal(EModalType.CASE_INSPECTOR, "open", {
      crate,
      previous: "BATTLE",
    });
  };

  return (
    <div className="relative flex h-24 w-[50rem] gap-0.5">
      {selector && (
        <div
          className="selector"
          style={{
            transform: `translateX(${currentRound < 3 ? (84 + 1) * currentRound : 270}px)`,
          }}
        />
      )}
      <div className="relative flex w-full items-center overflow-hidden">
        <motion.div
          initial={{ x: 0 }}
          animate={{ x: currentRound > 2 ? -86 * (currentRound - 2) : 0 }}
          transition={{ duration: 0.5 }}
          className="absolute flex gap-2"
        >
          {cases &&
            cases.map((battleCase, index) => {
              const caseElements = Array.from({
                length: battleCase.amount ?? 0,
              }).map((_, subIndex) => {
                const isActive = cumulativeIndex + subIndex === currentRound;

                return (
                  <div
                    className={twMerge(
                      "flex size-20 items-center justify-center rounded-md border border-gray-b bg-gray-main transition hover:border-gold-main",
                      isActive && "border-gold-main",
                    )}
                    key={`case-${index.toString()}-${subIndex.toString()}`}
                    onClick={() => viewCase(battleCase)}
                    role="button"
                    tabIndex={0}
                  >
                    <Image
                      src={battleCase.imageUrl}
                      className="absolute z-10 w-[6rem]"
                      alt="Cases"
                      width={200}
                      height={130}
                    />
                    <Icons.LogoGradient className="absolute size-12 text-white opacity-20" />
                  </div>
                );
              });

              cumulativeIndex += battleCase.amount ?? 0;
              return caseElements;
            })}
        </motion.div>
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
