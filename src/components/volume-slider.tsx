"use client";

import React, { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { soundManager } from "@/features/sound/sound-manager";
import Mute from "@/icons/mute.svg";
import Volume from "@/icons/volume.svg";
import { cn } from "@/lib/utils";

const VolumeSlider = ({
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
      <div
        className={cn(
          "absolute left-0 top-0 flex w-1/6 flex-col gap-3",
          className,
        )}
      >
        <Button
          variant="ghost"
          size={buttonSize}
          onClick={() => setVolumeSliderOpen(!volumeSliderOpen)}
        >
          <Volume className />
        </Button>
        {volumeSliderOpen && (
          <div
            className={cn(
              "absolute top-12 z-[999999] flex !w-48 items-center gap-3 p-3 bg-dark-1 rounded shadow-gray",
              sliderClassName,
              left ? "right-0" : "left-0",
            )}
          >
            <div
              className="cursor-pointer text-foreground transition-colors hover:text-yellow-2"
              onClick={() => handleVolumeChange([volume === 0 ? 50 : 0])}
            >
              {(volume === 0 && <Mute className="text-foreground" />) || (
                <Volume className />
              )}
            </div>
            <Slider
              value={[volume * 100]}
              max={100}
              min={0}
              step={5}
              onValueChange={handleVolumeChange}
            />
          </div>
        )}
      </div>
    </>
  );
};

export { VolumeSlider };
