"use client";

import React, { useEffect, useState } from "react";

import { Slider } from "@/components/ui/slider";
import { soundManager } from "@/features/sound/sound-manager";

const VolumeSliderSimple = ({
  className,
  buttonSize = "icon",
  sliderClassName,
  left,
}: {
  className?: string;
  buttonSize?: "icon" | "sm-icon" | "xs-icon";
  sliderClassName?: string;
  left?: boolean;
}) => {
  const [volumeSliderOpen, setVolumeSliderOpen] = useState<boolean>(false);
  const [volume, setVolume] = useState<number>(soundManager.getGlobalVolume());

  useEffect(() => {
    const updateVolume = () => setVolume(soundManager.getGlobalVolume());

    window.addEventListener("volumeChange", updateVolume);

    return () => window.removeEventListener("volumeChange", updateVolume);
  }, []);

  const handleVolumeChange = (value: number[]) => {
    const newVolume = value[0] / 100;
    setVolume(newVolume);
    soundManager.setGlobalVolume(newVolume);

    window.dispatchEvent(new Event("volumeChange"));
  };

  return (
    <>
      <Slider
        value={[volume * 100]}
        max={100}
        min={0}
        step={5}
        onValueChange={handleVolumeChange}
      />
    </>
  );
};

export { VolumeSliderSimple };
