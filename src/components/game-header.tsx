"use client";
import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { VolumeSlider } from "@/components/volume-slider";
import { Games } from "@/features/app/constants/games";
import { EModalType } from "@/features/modal/types";
import type { GameType } from "@/features/site/types";
import { useModal } from "@/hooks/useModal";
import Mines from "@/icons/mines.svg";
import Safety from "@/icons/safety.svg";
import { Theme } from "@/types/theme";

export default function GameHeader({
  game,
  hideTitle = false,
  children,
}: {
  game: GameType;
  hideTitle?: boolean;
  children?: React.ReactNode;
}) {
  const { openModal } = useModal(EModalType.PROVABLY_FAIR);
  const router = useRouter();
  const gameProps = Games[game];
  const selectedTheme = process.env.NEXT_PUBLIC_SITE_THEME;
  const handleOpenModal = () => {
    openModal({
      game,
      callSeedPair: true,
    });
  };

  return (
    <div className="flex w-full items-center justify-between relative">
      <div className="flex items-center gap-3">
        {selectedTheme === "siteC" ? (
          <gameProps.icon className="text-light-1" />
        ) : (
          <Button
            onClick={() => router.back()}
            variant={"dark"}
            size={"sm-icon"}
          >
            <ChevronLeft />
          </Button>
        )}

        <div className="flex gap-1.5 items-center">
          {/* <gameProps.icon className="!size-5 text-white" /> */}
          {!hideTitle && (
            <p className="font-semibold text-lg text-white">
              {gameProps?.name.message}
            </p>
          )}
        </div>
      </div>
      {children}
      <div className="flex items-center gap-1.5">
        <Button variant="grayNew" size="sm" className="text-xs" onClick={handleOpenModal}>
          <Safety className="text-green-5" />
          <span>Verify Odds</span>
        </Button>
        <VolumeSlider
          className="relative w-max"
          buttonSize="sm-icon"
          variant="ghost"
          left
        />
      </div>
    </div>
  );
}
