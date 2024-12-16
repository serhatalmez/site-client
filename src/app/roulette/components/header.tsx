"use client";

import Image from "next/image";
import { memo } from "react";
import { useShallow } from "zustand/react/shallow";

import { Box } from "@/components/box";
import { Button } from "@/components/ui/button";
import { VolumeSlider } from "@/components/volume-slider";
import { Icons } from "@/constants/icons";
import { EModalType } from "@/contexts/ModalContext";
import { useRouletteContext } from "@/contexts/RouletteContext/RouletteContext";
import { ERouletteColors } from "@/contexts/RouletteContext/types";
import { useAppStore } from "@/features/app/store";
import { useModal } from "@/hooks/useModal";
import { settings } from "@/utils/settings";

import HeaderHistoryTile from "./header-history-tile";
import HeaderTimer from "./header-timer";

interface ColorCounterProps {
  color: ERouletteColors;
  count: number;
  showDivider?: boolean;
}

const ColorCounter = memo(
  ({ color, count, showDivider = false }: ColorCounterProps) => {
    const imagePath =
      settings.eventMode === "xmas"
        ? `/assets/v2/roulette/xmas/${color.toLowerCase()}-counter.svg`
        : `/assets/v2/roulette/${color.toLowerCase()}-counter.svg`;

    return (
      <>
        <div className="bold flex items-center justify-center gap-1">
          <span className="text-sm text-white">{count}</span>
          <Image
            width={12}
            height={12}
            src={imagePath}
            alt={`${color.toLowerCase()} count`}
            className="h-[20px]"
          />
        </div>
        {showDivider && <div className="h-4 w-[2px] bg-gray-21" />}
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
      <div className="flex items-center justify-center gap-1 p-2">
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
    <Box className="flex items-center justify-center gap-4 rounded-md border border-gray-17 bg-dark-secondary px-3.5 py-1.5">
      {Object.values(ERouletteColors).map((color, index) => (
        <ColorCounter
          key={`count-${color}`}
          color={color}
          count={counts[color]}
          showDivider={index < 2}
        />
      ))}
    </Box>
  ),
);

ColorCounters.displayName = "ColorCounters";

const InfoButton = memo(() => {
  const { openModal } = useModal(EModalType.ROULETTE_INFO);

  return (
    <Button
      variant="secondary"
      size="sm-icon"
      onClick={openModal}
      className="right-0 top-0 size-8"
    >
      <Icons.Info />
    </Button>
  );
});

InfoButton.displayName = "InfoButton";

const Header = () => {
  const { isMobile } = useAppStore(
    useShallow((state) => ({
      isMobile: state.isMobile,
    })),
  );

  const { history, counts } = useRouletteContext();

  return (
    <div className="relative flex flex-col items-center justify-center gap-2 px-0.5">
      <div className="flex w-full items-center justify-between">
        <VolumeSlider className="relative w-max" />
        <HistorySection history={history} isMobile={isMobile} />
        <InfoButton />
      </div>
      <ColorCounters counts={counts} />
      <HeaderTimer />
    </div>
  );
};

export { Header };
