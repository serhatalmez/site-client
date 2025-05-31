"use client";
import { ChevronLeft } from "lucide-react";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { VolumeSlider } from "@/components/volume-slider";
import { EBattleMode } from "@/features/battles/constants";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import LinkIcon from "@/icons/link.svg";
import Safety from "@/icons/safety.svg";
import { useRouter } from "next/navigation";
import { VolumeSliderSimple } from "@/components/volume-slider-simple";
import { Volume2, VolumeOff } from "lucide-react";
import { soundManager } from "@/features/sound/sound-manager";

interface MinesHeaderProps {}

export default function BattleHeader({}: MinesHeaderProps) {
  const [showTooltip, setShowTooltip] = useState(false);
  const { openModal } = useModal(EModalType.PROVABLY_FAIR);
  const router = useRouter();
  const [soundOn, setSoundOn] = useState(true);

  function handleCopyLink() {
    navigator.clipboard.writeText(window.location.href);
    setShowTooltip(true);
    setTimeout(() => setShowTooltip(false), 2000);
  }

  function handleMute() {
    setSoundOn((prev) => !prev);
    soundManager.toggleMuteOn();

    window.dispatchEvent(new Event("volumeChange"));
  }

  function handleUnmute() {
    setSoundOn((prev) => !prev);
    soundManager.toggleMuteOff();

    window.dispatchEvent(new Event("volumeChange"));
  }

  return (
    <div className="relative flex w-full flex-col justify-between gap-0 rounded-md">
      <div className=" flex w-full items-center justify-between ">
        <div className="relative gap-3 z-10 flex items-center justify-between">
          <Button
            onClick={() => router.back()}
            variant="ghost"
            className="relative font-semibold transition-all duration-300 ease-in-out size-8"
          >
            <ChevronLeft className="size-5 text-light-2" />
          </Button>

          <p className="font-bold text-white">Mines</p>
        </div>

        <div className="rihgt-0 flex w-full items-center    justify-end  gap-1">
          <div className="relative">
            <Button variant="ghost" size="icon" onClick={handleCopyLink}>
              <LinkIcon className="size-5 text-light-2" />
            </Button>
            {showTooltip && (
              <div className="absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-gray-b px-3 py-1.5 text-sm font-medium text-white shadow-lg backdrop-blur-sm after:absolute after:left-1/2 after:top-full after:-translate-x-1/2 after:border-8 after:border-transparent after:border-t-gray-b">
                Link copied
              </div>
            )}
          </div>
          <Button
            variant="ghost"
            size="icon"
            className="relative  px-3 duration-300 ease-in-out"
            onClick={() => console.log("DO ME !")}
          >
            {soundOn ? (
              <Volume2 className="size-4 text-light-2" onClick={handleMute} />
            ) : (
              <VolumeOff
                className="size-4 text-light-2"
                onClick={handleUnmute}
              />
            )}
          </Button>

          <Button
            variant="ghost"
            size="icon"
            className="relative  px-3 duration-300 ease-in-out"
            onClick={() => console.log("DO ME !")}
          >
            <Safety className="text-light-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}
