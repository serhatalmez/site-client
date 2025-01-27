"use client";

import Image from "next/image";
import { memo, useMemo } from "react";
import { twMerge } from "tailwind-merge";
import { useShallow } from "zustand/react/shallow";

import { ProvablyFairModal } from "@/components/modals/provably-fair-modal";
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
  }
};

const ColorCounter = memo(
  ({ color, count, showDivider = false }: ColorCounterProps) => {
    const imagePath =
      settings.eventMode === "xmas"
        ? `https://cdn.csgold.bet/assets/v2/roulette/xmas/${color.toLowerCase()}-counter.svg`
        : `https://cdn.csgold.bet/assets/v2/roulette/v2.1/${color.toLowerCase()}-counter.svg`;

    return (
      <>
        <div
          className={twMerge(
            "bold flex items-center justify-center gap-1 rounded px-3.5 py-2",
            getCounterBackground(color),
          )}
        >
          <span
            className={twMerge(
              "text-sm font-medium text-black",
              getCounterTextColor(color),
            )}
          >
            {count}
          </span>
          <Image
            width={12}
            height={12}
            src={imagePath}
            alt={`a`}
            className="!size-3"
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

  const { history, counts, round } = useRouletteContext();
  const { openModal: openInfoModal } = useModal(EModalType.INFO_MODAL);
  const { openModal: openProvablyFairModal } = useModal(
    EModalType.PROVABLY_FAIR,
  );

  const Right = useMemo(() => {
    return (
      <div className="flex w-full items-center justify-between">
        <VolumeSlider className="relative w-max" buttonSize="size-10" />
        <div className="flex items-center justify-center gap-2">
          <Button
            size="icon"
            variant="ghost"
            className="  z-50 text-[10px] font-light tracking-widest"
            onClick={() =>
              openProvablyFairModal({
                id: round.id,
                game: "Spin",
                serverSeed: round.provablyFair.serverSeed,
                publicSeed: round.provablyFair.publicSeed,
                eosBlockId: round.provablyFair.eosBlockId,
                showPbSeed: false,
                showCreationTime: false,
              })
            }
          >
            {" "}
            Provably fair
          </Button>
          <Button
            variant="secondary"
            size="icon"
            onClick={() => openInfoModal({ type: "ROULETTE" })}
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

      <div className="flex w-full items-center justify-center">
        <HistorySection history={history} isMobile={isMobile} />
      </div>
      <ColorCounters counts={counts} />
      <div className="absolute top-0 flex w-full justify-between">{Right}</div>
    </div>
  );
};

export { Header };
