"use client";
import { ChevronLeft } from "lucide-react";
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
    <div className="flex w-full items-center justify-between px-2">
      {/* Left side: back button + title */}
      <div className="flex items-center gap-3">
        <Button
          onClick={() => router.back()}
          variant="ghost"
          className="relative size-8 font-semibold transition-all duration-300 ease-in-out"
        >
          <ChevronLeft className="size-4 text-light-2" />
        </Button>

        <p className="font-bold text-white">Mines</p>
      </div>

      {/* Right side: icons */}
      <div className="flex items-center gap-1">
        <Button variant="ghost" size="icon" onClick={handleCopyLink}>
          <LinkIcon className="size-4 text-light-2" />
        </Button>

        <VolumeSlider className="relative w-max " iconColor="text-light-2" />

        <Button variant="ghost" size="icon" onClick={openModal}>
          <Safety className="size-4 text-light-2" />
        </Button>
      </div>
    </div>
  );
}
