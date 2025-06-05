"use client";
import { ChevronLeft, Volume2, VolumeOff } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { VolumeSlider } from "@/components/volume-slider";
import { EModalType } from "@/features/modal/types";
import { soundManager } from "@/features/sound/sound-manager";
import { useModal } from "@/hooks/useModal";
import LinkIcon from "@/icons/link.svg";
import Safety from "@/icons/safety.svg";

export default function BattleHeader() {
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
    <div className=" flex w-full items-center justify-between ">
      <div className="relative  z-10 flex items-center  gap-3">
        <Button
          onClick={() => router.back()}
          variant="ghost"
          className="relative size-8 font-semibold transition-all duration-300 ease-in-out"
        >
          <ChevronLeft className="size-4 text-light-2" />
        </Button>

        <p className="font-bold text-white">Mines</p>
      </div>

      <div className=" relative flex w-full items-center">
        <div className="relative flex cursor-pointer items-center gap-0">
          <div className="group relative flex cursor-pointer items-center gap-0 px-3">
            <div className="relative">
              <Button
                variant="ghost"
                size="icon"
                onClick={() =>
                  navigator.clipboard.writeText(window.location.href)
                }
              >
                <LinkIcon className="size-4 text-light-2" />
              </Button>
            </div>
            <Button variant="ghost" size="icon">
              {soundOn ? (
                <>
                  <Volume2 className="size-4 text-light-2" />
                  {/* <div className="absolute left-8 top-full mt-1  opacity-0 transition-opacity duration-200 group-hover:opacity-100">
                    <VolumeSliderSimple className="flex w-[80px] text-light-2" />
                  </div> */}
                </>
              ) : (
                <VolumeOff
                  className="size-4 text-light-2"
                  onClick={handleUnmute}
                />
              )}
            </Button>
          </div>

          <VolumeSlider
            className="!relative !w-auto !text-light-2"
            sliderClassName="right-0"
            left
          />
        </div>
        <Button variant="ghost" size="icon">
          <Safety className="size-4 text-light-2" />
        </Button>
      </div>
    </div>
  );
}
