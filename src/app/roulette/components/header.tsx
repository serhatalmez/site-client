"use client";

import Image from "next/image";
import { useShallow } from "zustand/react/shallow";

import { Box } from "@/components/box";
import { Button } from "@/components/ui/button";
import { VolumeSlider } from "@/components/volume-slider";
import { Icons } from "@/constants/icons";
import { useRouletteContext } from "@/contexts/RouletteContext/RouletteContext";
import { ERouletteColors } from "@/contexts/RouletteContext/types";
import { useAppStore } from "@/features/app/store";
import { useModalStore } from "@/features/modal/store";
import { EModalType } from "@/features/modal/types";
import { settings } from "@/utils/settings";

import HeaderHistoryTile from "./header-history-tile";
import HeaderTimer from "./header-timer";

const Header = () => {
  const { isMobile } = useAppStore(
    useShallow((state) => ({
      isMobile: state.isMobile,
    })),
  );

  const { history, counts } = useRouletteContext();

  const shownHistory = isMobile
    ? [...history].reverse().slice(-5)
    : [...history].reverse();

  const { toggleModal } = useModalStore(
    useShallow((state) => ({
      toggleModal: state.toggleModal,
    })),
  );

  return (
    <div className="relative flex flex-col items-center justify-center gap-2 px-0.5">
      <div className="flex w-full items-center justify-between">
        <VolumeSlider className="relative w-max" />
        <div className="flex items-center justify-center gap-1 p-2">
          {shownHistory.map((entry, index) => {
            return (
              <HeaderHistoryTile
                key={`entry-${index}`}
                entry={entry}
                index={index}
              />
            );
          })}
        </div>
        <Button
          variant="secondary"
          size="sm-icon"
          onClick={() => toggleModal(EModalType.ROULETTE_INFO, "open")}
          className="right-0 top-0 size-8"
        >
          <Icons.Info />
        </Button>
      </div>

      <Box
        className={
          "flex items-center justify-center gap-4 rounded-md border border-gray-17 bg-dark-secondary px-3.5 py-1.5"
        }
      >
        {Object.values(ERouletteColors).map((color, index) => (
          <>
            <div
              key={`count-${index}`}
              className={"bold flex items-center justify-center gap-1"}
            >
              <span className="text-sm text-white">{counts[color]}</span>
              <Image
                width={12}
                height={12}
                src={
                  settings.eventMode === "xmas"
                    ? `/assets/v2/roulette/xmas/${color.toLowerCase()}-counter.svg`
                    : `/assets/v2/roulette/${color.toLowerCase()}-counter.svg`
                }
                alt={`${color.toLocaleLowerCase()} count`}
                className="h-[20px]"
              />
            </div>
            {index === 0 && <div className="h-4 w-[2px] bg-gray-21" />}
            {index === 1 && <div className="h-4 w-[2px] bg-gray-21" />}
          </>
        ))}
      </Box>
      <HeaderTimer />
    </div>
  );
};

export { Header };
