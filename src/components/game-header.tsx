"use client";
import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { VolumeSlider } from "@/components/volume-slider";
import { Games } from "@/features/app/constants/games";
import { EModalType } from "@/features/modal/types";
import { GameType } from "@/features/site/types";
import { useModal } from "@/hooks/useModal";
import Link from "@/icons/link.svg";
import Safety from "@/icons/safety.svg";
import { Trans } from "@lingui/react/macro";

export default function GameHeader({
  game,
  hideTitle = false,
  hideRight,
  children,
  left,
}: {
  game: GameType;
  hideTitle?: boolean;
  hideRight?: boolean;
  children?: React.ReactNode;
  left?: React.ReactNode;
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
    <div className="flex w-full items-center justify-between relative gap-3">
      {left ? (
        left
      ) : (
        <div className="flex items-center gap-2">
          {selectedTheme === "diamonds" ? (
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

          {!hideTitle && (
            <div className="flex gap-1.5 items-center">
              <p className="font-semibold text-lg text-light-1">
                {gameProps?.name.message}
              </p>
            </div>
          )}
        </div>
      )}
      {children}
      {!hideRight && (
        <div className="flex items-center gap-2 ml-auto">
          <Button variant="ghost" size="sm-icon" onClick={handleOpenModal}>
            <Link className="size-5" />
          </Button>
          <VolumeSlider
            className="relative w-max"
            buttonSize="sm-icon"
            variant="ghost"
            left
          />
          <Button
            variant="grayNew"
            size="sm"
            className="text-xs"
            onClick={handleOpenModal}
          >
            <Safety className="text-green-5" />
            <span>Verify Odds</span>
          </Button>
        </div>
      )}
    </div>
  );
}
