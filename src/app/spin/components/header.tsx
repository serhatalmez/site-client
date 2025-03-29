"use client";

import Image from "next/image";
import { memo } from "react";
import { twMerge } from "tailwind-merge";
import { useShallow } from "zustand/react/shallow";

import type { IRouletteHeaderProps } from "@/app/spin/constants/types";
import { ERouletteColors } from "@/app/spin/constants/types";
// import { useShallow } from "zustand/react/shallow";
// import { ProvablyFairModal } from "@/components/modals/provably-fair-modal";
import { Button } from "@/components/ui/button";
// import { VolumeSlider } from "@/components/volume-slider";
import { Icons } from "@/constants/icons";
import { useAppStore } from "@/features/app/store";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
// import { useAppStore } from "@/features/app/store";
import { settings } from "@/utils/settings";

import { rouletteColors } from "../constants/colors";
import HeaderHistoryTile from "./header-history-tile";

interface ColorCounterProps {
  color: ERouletteColors;
  count: number;
}

const ColorCounter = memo(({ color, count }: ColorCounterProps) => {
  const imagePath =
    settings.eventMode === "xmas"
      ? `https://cdn.csgold.bet/assets/v2/roulette/xmas/${color.toLowerCase()}-counter.svg`
      : `https://cdn.csgold.bet/assets/v2/roulette/v2.2/${color.toLowerCase()}-counter.svg`;

  return (
    <>
      <div
        className={twMerge(
          "bold flex items-center justify-center gap-1 rounded px-3.5 py-1.5 mx-0.3 border border-gray-500 border-opacity-50",
          rouletteColors[color].counterClassName,
        )}
      >
        <span
          className={twMerge(
            "text-sm font-medium text-black text-center w-4",
            rouletteColors[color].counterTextClassName,
          )}
        >
          {count}
        </span>
        <Image
          className="size-[16px]"
          width={16}
          height={16}
          src={imagePath}
          alt={"counter"}
        />
      </div>
    </>
  );
});

ColorCounter.displayName = "ColorCounter";

const HistorySection = memo(
  ({ history, isMobile }: { history: number[]; isMobile: boolean }) => {
    const shownHistory = isMobile
      ? [...history].reverse().slice(-5)
      : [...history].reverse();

    return (
      <div className="flex items-center justify-center gap-1">
        {shownHistory.map((entry, index) => (
          <HeaderHistoryTile
            key={`entry-${index}`}
            entry={entry}
            index={index}
            active={index === shownHistory.length - 1}
          />
        ))}
      </div>
    );
  },
);

HistorySection.displayName = "HistorySection";

const Header = ({ history, counts, round }: IRouletteHeaderProps) => {
  const { isMobile } = useAppStore(
    useShallow((state) => ({
      isMobile: state.isMobile,
    })),
  );

  const { openModal } = useModal(EModalType.INFO_MODAL);

  const handleOpenModal = () => {
    openModal({
      type: "ROULETTE",
      data: {
        id: round.id,
        game: "Spin",
        serverSeed: round.provablyFair.serverSeed,
        publicSeed: round.provablyFair.publicSeed,
        eosBlockId: round.provablyFair.eosBlockId,
        showPbSeed: false,
        showCreationTime: false,
      },
    });
  };

  return (
    <div className="flex w-full flex-col items-center justify-between gap-2.5 ">
      <div className="right-0 top-0 mb-[-50px] flex w-full items-center justify-end">
        <Button variant="secondary" size="icon" onClick={handleOpenModal}>
          <Icons.Info />
        </Button>
      </div>

      <div className="flex items-center justify-center gap-1 rounded-md border-none bg-transparent px-3.5 py-1.5">
        {Object.values(ERouletteColors).map((color) => (
          <ColorCounter
            key={`count-${color}`}
            color={color}
            count={counts[color]}
          />
        ))}
      </div>

      <div className="flex w-full items-center justify-center">
        <HistorySection history={history} isMobile={isMobile} />
      </div>
    </div>
  );
};

export { Header };
