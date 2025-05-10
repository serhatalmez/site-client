"use client";

import Image from "next/image";
import { memo } from "react";

import type { IRouletteHeaderProps } from "@/app/spin/constants/types";
import { ERouletteColors } from "@/app/spin/constants/types";
import { useDeviceSize } from "@/features/app/hooks/useMobile";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import Info from "@/icons/info.svg";
import Volume from "@/icons/volume.svg";
import { colorToNumber } from "@/utils/number-to-color";
import { settings } from "@/utils/settings";

import HeaderHistoryTile from "./header-history-tile";
import { getImagePath } from "./helpers/utils";

interface ColorCounterProps {
  color: ERouletteColors;
  count: number;
}

const ColorCounter = memo(({ color, count }: ColorCounterProps) => {
  const imagePath =
    settings.eventMode === "xmas"
      ? `https://cdn.csgold.bet/assets/v2/roulette/xmas/${color.toLowerCase()}-counter.svg`
      : `${getImagePath(colorToNumber(color))}`;

  return (
    <>
      <div className="flex items-center justify-between gap-1.5">
        <Image
          className="size-[16px]"
          width={16}
          height={16}
          src={imagePath}
          alt={"counter"}
        />
        <span className={"text-center text-sm font-semibold text-white"}>
          {count}
        </span>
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
      <div className="flex w-full items-center justify-center gap-4">
        <div className="text-sm font-semibold text-light-3">Previous Rolls</div>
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
      </div>
    );
  },
);

HistorySection.displayName = "HistorySection";

const Header = ({ history, counts, round }: IRouletteHeaderProps) => {
  const { isMobile } = useDeviceSize();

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
    <div className="flex w-full items-center justify-between">
      <div className="flex items-center gap-4 rounded-md">
        {Object.values(ERouletteColors).map((color) => (
          <ColorCounter
            key={`count-${color}`}
            color={color}
            count={counts[color]}
          />
        ))}
      </div>

      <div className="flex w-fit items-center justify-center">
        <HistorySection history={history} isMobile={isMobile} />
      </div>

      <div className="flex w-fit items-center justify-end gap-2">
        <div
          className="flex cursor-pointer items-center gap-1 px-3"
          onClick={handleOpenModal}
        >
          <Volume className="size-5 text-light-4" />
          <div className="text-sm font-semibold text-light-4">Sound On</div>
        </div>
        <div
          className="flex cursor-pointer items-center gap-1 px-3"
          onClick={handleOpenModal}
        >
          <Info className="size-5 text-light-4" />
          <div className="text-sm font-semibold text-light-4">Fairness</div>
        </div>
      </div>
    </div>
  );
};

export { Header };
