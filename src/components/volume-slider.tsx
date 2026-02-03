"use client";

import React, { useEffect, useState } from "react";

import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { Slider } from "@/components/ui/slider";
import { soundManager } from "@/features/sound/sound-manager";
import Mute from "@/icons/mute.svg";
import Volume from "@/icons/volume.svg";
import { cn } from "@/lib/utils";

const VolumeSlider = ({
  side = "bottom",
  align = "start",
}: {
  side?: "top" | "right" | "bottom" | "left";
  align?: "start" | "center" | "end";
}) => {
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

  const toggleMute = () => {
    handleVolumeChange([volume === 0 ? 50 : 0]);
  };

  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant={"link"}>
          {volume === 0 ? (
            <Mute className="!size-4" />
          ) : (
            <Volume className="!size-4" />
          )}
        </Button>
      </PopoverTrigger>
      <PopoverContent
        side={side}
        align={align}
        className="w-48 p-3 bg-dark-1 border-light-5 shadow-gray"
      >
        <div className="flex items-center gap-3">
          <button
            type="button"
            className="cursor-pointer text-foreground transition-colors hover:text-primary"
            onClick={toggleMute}
            aria-label={volume === 0 ? "Unmute" : "Mute"}
          >
            {volume === 0 ? (
              <Mute className="size-4" />
            ) : (
              <Volume className="size-4" />
            )}
          </button>
          <Slider
            value={[volume * 100]}
            max={100}
            min={0}
            step={5}
            onValueChange={handleVolumeChange}
            className="flex-1"
            aria-label="Volume"
          />
        </div>
      </PopoverContent>
    </Popover>
  );
};

export { VolumeSlider };
