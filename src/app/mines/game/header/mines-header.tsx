"use client";
import { ChevronLeft, Volume2, VolumeOff } from "lucide-react";
import { useRouter } from "next/navigation";
import { useState } from "react";

import { Button } from "@/components/ui/button";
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
    <div className="relative flex w-full flex-col justify-between gap-0 rounded-md">
      <div className=" flex w-full items-center justify-between ">
        <div className="relative z-10 flex items-center justify-between gap-3">
          <Button
            onClick={() => router.back()}
            variant="ghost"
            className="relative size-8 font-semibold transition-all duration-300 ease-in-out"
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
          >
            <Safety className="text-light-2" />
          </Button>
        </div>
      </div>
    </div>
  );
}
