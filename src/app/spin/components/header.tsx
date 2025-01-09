"use client";

import Image from "next/image";
import { memo, useMemo } from "react";
import { useShallow } from "zustand/react/shallow";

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
        ? `https://cdn.csgold.bet/assets/v2/roulette/xmas/${color.toLowerCase()}-counter.svg`
        : `https://cdn.csgold.bet/assets/v2/roulette/${color.toLowerCase()}-counter.svg`;

    return (
      <>
        <div className="bold flex items-center justify-center gap-1 rounded-md bg-gray-main px-3 py-2 shadow-counter">
          <span className="text-sm font-medium text-foreground">{count}</span>
          <Image
            width={12}
            height={12}
            src={imagePath}
            alt={`a`}
            className="h-[20px]"
          />
        </div>
        {showDivider && <div className="bg-gray-21 h-4 w-[2px]" />}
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
    <div className="flex items-center justify-center gap-2 rounded-md border-none bg-transparent px-3.5 py-1.5">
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
  const { isMobile } = useAppStore(
    useShallow((state) => ({
      isMobile: state.isMobile,
    })),
  );

  const { history, counts } = useRouletteContext();
  const { openModal } = useModal(EModalType.ROULETTE_INFO);

  const Right = useMemo(() => {
    return (
      <div className="flex w-full items-center justify-between">
        <VolumeSlider className="relative w-max" buttonSize="size-10" />
        <Button variant="secondary" size="icon" onClick={openModal}>
          <Icons.Info />
        </Button>
      </div>
    );
  }, [openModal]);

  return (
    <div className="relative flex w-full flex-col items-center justify-center gap-2 px-0.5">
      <div className="flex w-full items-center justify-center">
        <HistorySection history={history} isMobile={isMobile} />
      </div>
      <ColorCounters counts={counts} />
      {!isMobile && <HeaderTimer />}
      <div className="absolute top-0 flex w-full justify-between md:hidden">
        {Right}
      </div>
    </div>
  );
};

export { Header };
