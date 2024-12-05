import Image from "next/image";
import React from "react";
import { twMerge } from "tailwind-merge";

import { Modal } from "@/components/modal";
import { Icons } from "@/constants/icons";
import type { ICase } from "@/features/battles/types";
import { getPriceColor } from "@/utils/price-to-color";

import ItemCard from "./item-card";

const Cases = ({ cases, selector, currentRound }: ICasesProps) => {
  const [isOpen, setIsOpen] = React.useState(false);
  const [inspectingCrate, setInspectingCrate] = React.useState<ICase | null>(
    null,
  );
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
                  // console.log(crate);
                  // toggleModal(EModalType.CASE_INSPECTOR, "open", {
                  //   _case: crate,
                  //   previous: "BATTLE",
                  // });
                  setInspectingCrate(crate);
                  setIsOpen(true);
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
      <Modal
        isOpen={isOpen}
        onClose={() => {
          setIsOpen(false);
          setInspectingCrate(null);
        }}
        // disableXButton
        title={
          <div className="flex">
            <Image
              src={inspectingCrate?.imageUrl ? inspectingCrate.imageUrl : ""}
              alt="Cases"
              width={90}
              height={54}
            />
            <div className="flex items-center gap-2 text-sm">
              <span className="flex items-center uppercase text-white/50">
                {inspectingCrate?.name}
              </span>
              <span className="flex items-center gap-2">
                <Icons.Coin />
                {inspectingCrate?.price}
              </span>
            </div>
          </div>
        }
      >
        <div className="case-inspector">
          <div className="case-inspector-header">
            <div className="case-inspector-left-header"></div>
          </div>
          <div className="grid max-h-[500px] grid-cols-battle-cases gap-4 p-4">
            {inspectingCrate?.skins.map((item, index) => {
              item.color = getPriceColor(item.price, inspectingCrate.skins);

              return (
                <React.Fragment key={index}>
                  <ItemCard item={item} />
                </React.Fragment>
              );
            })}
          </div>
        </div>
      </Modal>
    </div>
  );
};

interface ICasesProps {
  cases: ICase[];
  currentRound: number;
  selector: boolean;
}

export { Cases };
