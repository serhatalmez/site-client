"use client";
import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { VolumeSlider } from "@/components/volume-slider";
import { Games } from "@/features/app/constants/games";
import { EModalType } from "@/features/modal/types";
import type { GameType } from "@/features/site/types";
import { useModal } from "@/hooks/useModal";
import Safety from "@/icons/safety.svg";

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

  const handleOpenModal = () => {
    openModal({
      game,
      callSeedPair: true,
    });
  };

  return (
    <div className="flex w-full items-center justify-between relative">
      <div className="flex items-center gap-3">
        <Button onClick={() => router.back()} variant={"dark"} size={"sm-icon"}>
          <ChevronLeft />
        </Button>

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
        <VolumeSlider
          className="relative w-max"
          buttonSize="sm-icon"
          variant="dark"
        />

        <Button variant="dark" size="sm-icon" onClick={handleOpenModal}>
          <Safety />
        </Button>
      </div>
    </div>
  );
}
