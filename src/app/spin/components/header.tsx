"use client";

import Image from "next/image";
import { memo, useMemo } from "react";
import { twMerge } from "tailwind-merge";
import { useShallow } from "zustand/react/shallow";

import { ProvablyFairModal } from "@/components/modals/provably-fair-modal";
import { Button } from "@/components/ui/button";
import { VolumeSlider } from "@/components/volume-slider";
import { Icons } from "@/constants/icons";
import { useRouletteContext } from "@/contexts/RouletteContext/RouletteContext";
import { ERouletteColors } from "@/contexts/RouletteContext/types";
import { useAppStore } from "@/features/app/store";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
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
  ({ history, isTablet }: { history: number[]; isTablet: boolean }) => {
    const shownHistory = isTablet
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

const Header = () => {
  const { isTablet } = useAppStore(
    useShallow((state) => ({
      isTablet: state.isTablet,
    })),
  );

  const { history, counts, round } = useRouletteContext();
  const { openModal: openInfoModal } = useModal(EModalType.INFO_MODAL);
  const { openModal: openProvablyFairModal } = useModal(
    EModalType.PROVABLY_FAIR,
  );

  const Right = useMemo(() => {
    return (
      <div className="flex w-full items-center justify-between">
        <VolumeSlider className="relative w-max" />
        <div className="flex items-center justify-center gap-2">
          <Button
            variant="secondary"
            size="icon"
            onClick={() =>
              openInfoModal({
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
              })
            }
          >
            <Icons.Info />
          </Button>
        </div>
      </div>
    );
  }, [openProvablyFairModal]);

  return (
    <div className="relative flex w-full flex-col items-center justify-center gap-2 px-0.5">
      <ProvablyFairModal />

      <ColorCounters counts={counts} />
      <div className="flex w-full items-center justify-center">
        <HistorySection history={history} isTablet={isTablet} />
      </div>
      <div className="absolute top-0 flex w-full justify-between">{Right}</div>
    </div>
  );
};

export { Header };
