"use client";
import { t } from "@lingui/core/macro";
import { Trans } from "@lingui/react";
import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { VolumeSlider } from "@/components/volume-slider";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import Safety from "@/icons/safety.svg";

export default function MinesHeader() {
  const { openModal } = useModal(EModalType.PROVABLY_FAIR);
  const router = useRouter();

  const handleOpenModal = () => {
    openModal({
      game: t`Mines`,
      callSeedPair: true,
    });
  };

  return (
    <div className="flex w-full items-center justify-between">
      <div className="flex items-center gap-3">
        <Button
          onClick={() => router.back()}
          variant="ghost"
          className="relative size-8 font-semibold transition-all duration-300 ease-in-out"
        >
          <ChevronLeft className="size-4 text-light-2" />
        </Button>

        <p className="font-bold text-white">
          <Trans id="landing.mines"></Trans>
        </p>
      </div>

      <div className="flex items-center gap-1">
        <VolumeSlider className="relative w-max " iconColor="text-light-2" />

        <Button variant="ghost" size="icon" onClick={handleOpenModal}>
          <Safety className="size-4 text-light-2" />
        </Button>
      </div>
    </div>
  );
}
