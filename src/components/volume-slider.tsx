import React, { useState } from "react";
import { twMerge } from "tailwind-merge";
import { useShallow } from "zustand/react/shallow";

import { Button } from "@/components/ui/button";
import { Slider } from "@/components/ui/slider";
import { Icons } from "@/constants/icons";
import { useAppStore } from "@/features/app/store";

const VolumeSlider = ({
  className,
  buttonSize,
  sliderClassName,
  left,
}: {
  className?: string;
  buttonSize?: string;
  sliderClassName?: string;
  left?: boolean;
}) => {
  const [volumeSliderOpen, setVolumeSliderOpen] = useState<boolean>(false);

  const { volume, setVolume } = useAppStore(
    useShallow((state) => ({
      volume: state.volume,
      setVolume: state.setVolume,
    })),
  );

  return (
    <>
      <div
        className={twMerge(
          "absolute left-0 top-0 flex w-1/6 flex-col gap-3",
          className,
        )}
      >
        <Button
          variant="secondary"
          size="icon"
          className={twMerge("size-8", buttonSize)}
          onClick={() => setVolumeSliderOpen(!volumeSliderOpen)}
        >
          <Icons.Unmute />
        </Button>
        {volumeSliderOpen && (
          <div
            className={twMerge(
              "absolute top-12 z-20 flex !w-48 items-center gap-2 rounded-md border border-gray-b bg-gray-secondary p-3",
              sliderClassName,
              left ? "right-0" : "left-0",
            )}
          >
            <div
              className="cursor-pointer text-foreground transition-colors hover:text-gold-main"
              onClick={() => (volume === 0 ? setVolume(0.5) : setVolume(0))}
            >
              {(volume === 0 && <Icons.Mute className="text-foreground" />) || (
                <Icons.Unmute />
              )}
            </div>
            <Slider
              value={[volume * 100]}
              max={100}
              min={0}
              step={1}
              onValueChange={(value) => setVolume(value[0] / 100)}
            />
          </div>
        )}
      </div>
    </>
  );
};

export { VolumeSlider };
