"use client";

import React, { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { soundManager } from "@/features/sound/sound-manager";
import Mute from "@/icons/mute.svg";
import Volume from "@/icons/volume.svg";
import { cn } from "@/lib/utils";

const VolumeSlider = ({
  className,
  buttonSize = "icon",
  mobileSize,
  sliderClassName,
  left,
  variant = "ghost",
  iconColor,
}: {
  className?: string;
  buttonSize?: "icon" | "sm-icon" | "xs-icon";
  mobileSize?: "icon" | "sm-icon" | "xs-icon";
  sliderClassName?: string;
  left?: boolean;
  iconColor?: string;
  variant?: "ghost" | "secondary" | "dark" | "default" | "grayNew";
}) => {
  const [volumeSliderOpen, setVolumeSliderOpen] = useState<boolean>(false);
  const [volume, setVolume] = useState<number>(soundManager.getGlobalVolume());
  const dropdownRef = useRef<HTMLDivElement>(null);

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
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setVolumeSliderOpen(false);
      }
    };

    document.addEventListener("mousedown", handleClickOutside);
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
    };
  }, []);

  return (
    <>
      <div
        className={cn(
          "absolute left-0 top-0 flex w-1/6 flex-col gap-3",
          className,
        )}
        ref={dropdownRef}
      >
        <Button
          variant={variant}
          size={buttonSize}
          mobileSize={mobileSize}
          onClick={() => setVolumeSliderOpen(!volumeSliderOpen)}
        >
          <Volume className={cn(iconColor || "text-inherit")} />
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
              {(volume === 0 && (
                <Mute className={iconColor || "text-inherit"} />
              )) || <Volume className={iconColor || "text-inherit"} />}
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

