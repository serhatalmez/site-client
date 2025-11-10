"use client";
import { Trans } from "@lingui/react/macro";
import { ChevronLeft } from "lucide-react";
import { useRouter } from "next/navigation";

import { Button } from "@/components/ui/button";
import { VolumeSlider } from "@/components/volume-slider";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import Safety from "@/icons/safety.svg";
import Upgrader from "@/icons/upgrader.svg";
export default function UpgraderHeader() {
  const { openModal } = useModal(EModalType.PROVABLY_FAIR);
  const router = useRouter();

  return (
    <div className="flex w-full items-center justify-between">
      <div className="flex items-center gap-2.5">
        <Button
          onClick={() => router.back()}
          variant="ghost"
          className="relative size-8 font-semibold transition-all duration-300 ease-in-out"
        >
          <ChevronLeft className="size-4 text-light-2" />
        </Button>

        <div className="flex items-center gap-2.5">
          <Upgrader className="size-4 text-light-2" />
          <p className="font-bold text-white">
            <Trans id="upgrader.title">Upgrader</Trans>
          </p>
        </div>
      </div>

      <div className="flex items-center gap-1">
        <VolumeSlider className="relative w-max " iconColor="text-light-2" />
        <Button
          variant="ghost"
          size="icon"
          onClick={() => openModal({ game: "Upgrader" })}
        >
          <Safety className="size-4 text-light-2" />
        </Button>
      </div>
    </div>
  );
}
