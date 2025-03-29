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

import HeaderHistoryTile from "./header-history-tile";

interface ColorCounterProps {
  color: ERouletteColors;
  count: number;
  showDivider?: boolean;
}

const getCounterBackground = (color: ERouletteColors) => {
  switch (color) {
    case ERouletteColors.RED:
      return "bg-[#d6d6d6]";
    case ERouletteColors.BLACK:
      return "bg-[#1a1e27]";
    case ERouletteColors.GOLD:
      return "bg-gold-main";
    case ERouletteColors.BAIT:
      return "bg-bait-card";
  }
};

const getCounterTextColor = (color: ERouletteColors) => {
  switch (color) {
    case ERouletteColors.RED:
      return "text-black";
    case ERouletteColors.BLACK:
      return "text-white";
    case ERouletteColors.GOLD:
      return "text-black";
    case ERouletteColors.BAIT:
      return "text-white";
  }
};

const ColorCounter = memo(
  ({ color, count, showDivider = false }: ColorCounterProps) => {
    const imagePath =
      settings.eventMode === "xmas"
        ? `https://cdn.csgold.bet/assets/v2/roulette/xmas/${color.toLowerCase()}-counter.svg`
        : `https://cdn.csgold.bet/assets/v2/roulette/v2.2/${color.toLowerCase()}-counter.svg`;

    return (
      <>
        <div
          className={twMerge(
            "bold flex items-center justify-center gap-1 rounded px-3.5 py-1.5 mx-0.3 border border-gray-500 border-opacity-50",
            getCounterBackground(color),
          )}
        >
          <span
            className={twMerge(
              "text-sm font-medium text-black text-center w-4",
              getCounterTextColor(color),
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
  },
);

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

const ColorCounters = memo(
  ({ counts }: { counts: Record<ERouletteColors, number> }) => (
    <div className="flex items-center justify-center gap-1 rounded-md border-none bg-transparent px-3.5 py-1.5">
      {Object.values(ERouletteColors).map((color, index) => (
        <ColorCounter
          key={`count-${color}`}
          color={color}
          count={counts[color]}
          showDivider={index < 2}
        />
      ))}
    </div>
  ),
);

ColorCounters.displayName = "ColorCounters";

const Header = ({ history, counts, round }: IRouletteHeaderProps) => {
  const { isMobile } = useAppStore(
    useShallow((state) => ({
      isMobile: state.isMobile,
    })),
  );

  const { openModal } = useModal(EModalType.INFO_MODAL);

  const handleOpenModal = () => {
    // console.log("round", round);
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

      <ColorCounters counts={counts} />
      <div className="flex w-full items-center justify-center">
        <HistorySection history={history} isMobile={isMobile} />
      </div>
    </div>
  );
};

export { Header };
