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

export default function GameHeader({ game }: { game: GameType }) {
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
    <div className="flex w-full items-center justify-between">
      <div className="flex items-center gap-3">
        <Button onClick={() => router.back()} variant="link">
          <ChevronLeft className="!size-6" />
        </Button>

        <p className="text-lg font-bold text-white">
          {gameProps?.name.message}
        </p>
      </div>

      <div className="flex items-center gap-1.5">
        <VolumeSlider className="relative w-max" />

        <Button variant="ghost" size="icon" onClick={handleOpenModal}>
          <Safety className="!size-5" />
        </Button>
      </div>
    </div>
  );
}
