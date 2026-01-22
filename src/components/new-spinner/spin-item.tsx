import { motion, type Variants } from "motion/react";
import Image from "next/image";
import React, {
  forwardRef,
  useEffect,
  useImperativeHandle,
  useMemo,
  useRef,
} from "react";
import type { ClassNameValue } from "tailwind-merge";

import { SOUND_KEYS } from "@/features/app/constants/sounds";
import { GRADE_TO_COLORS } from "@/features/battles/constants";
import type { CaseSkinInterface } from "@/features/battles/types";
import { soundManager } from "@/features/sound/sound-manager";
import { cn } from "@/lib/utils";

import { Imgproxy } from "../imgproxy";

// Create motion Image component
const MotionImage = motion(Image);

// Animation variants for item image
const IMAGE_VARIANTS: Variants = {
  inactive: {
    scale: 1.05,
    opacity: 0.6,
    y: 0,
    filter: "brightness(0.5)",
    transition: {
      duration: 0.2,
    },
  },
  active: {
    scale: 1.2,
    opacity: 1,
    y: 0,
    filter: "brightness(1)",
    transition: {
      duration: 0.2,
    },
  },
  winning: {
    scale: 1.2,
    opacity: 1,
    filter: ["brightness(1)", "brightness(1.1)", "brightness(1)"],
    transition: {
      duration: 0.25,
      ease: "easeOut",
      y: {
        duration: 2,
        repeat: Infinity,
        ease: "easeOut",
      },
      filter: {
        duration: 2,
        repeat: Infinity,
      },
    },
  },
};

interface SpinItemProps {
  item: CaseSkinInterface;
  index: number;
  className?: ClassNameValue;
}

interface SpinItemRefHandle {
  setActive: (isActive: boolean) => void;
  setWinning: (isWinning: boolean) => void;
  divRef: React.RefObject<HTMLDivElement>;
}

const SpinItem = forwardRef<SpinItemRefHandle, SpinItemProps>(
  ({ item, index, className }, ref) => {
    const [active, setActive] = React.useState(false);
    const [isWinning, setIsWinning] = React.useState(false);

    const divRef = useRef<HTMLDivElement>(null);
    const videoRef = useRef<HTMLVideoElement | null>(null);
    const colorSet = item
      ? GRADE_TO_COLORS[
          (item.color as keyof typeof GRADE_TO_COLORS) || "unknown"
        ] || GRADE_TO_COLORS.unknown
      : GRADE_TO_COLORS.unknown;

    const isGoldItem = item?.id === -1;

    const handleSetActive = (isActive: boolean) => {
      setActive(isActive);
    };

    const handleSetWinning = (winning: boolean) => {
      setActive(false);
      setIsWinning(winning);
    };

    useEffect(() => {
      const video = videoRef.current;
      if (!video) return;
      if (isWinning) {
        // Play from the beginning when marked as winning
        try {
          video.currentTime = 0;
        } catch {}
        void video.play();
      } else {
        video.pause();
        try {
          video.currentTime = 0;
        } catch {}
      }
    }, [isWinning]);

    useImperativeHandle(
      ref,
      () => ({
        setActive: handleSetActive,
        setWinning: handleSetWinning,
        divRef,
      }),
      [],
    );

    // Determine current animation variant
    const currentVariant = useMemo(() => {
      if (isWinning) return "winning";
      if (active) return "active";
      return "inactive";
    }, [active, isWinning]);

    if (!item) return null;

    return (
      <div
        className={cn(
          className,
          active && "opacity-100",
          "spin-item relative before:content-[''] before:block before:pb-[75%]",
        )}
        ref={divRef}
        style={
          !isGoldItem
            ? isWinning
              ? ({
                  "--item-color": colorSet.main,
                  "--gradient-size": "45%",
                  "--gradient-opacity": "0.75",
                } as React.CSSProperties)
              : active
                ? ({
                    "--item-color": colorSet.main,
                    "--gradient-size": "45%",
                    "--gradient-opacity": "0.5",
                  } as React.CSSProperties)
                : ({
                    "--item-color": colorSet.main,
                    "--gradient-size": "40%",
                    "--gradient-opacity": "0.05",
                  } as React.CSSProperties)
            : undefined
        }
        data-index={index}
        data-active={active}
        data-winning={isWinning}
      >
        {/* Stickers */}
        {!isGoldItem && item.additionalData?.stickers?.length && (
          <div className="absolute top-1/2 z-[100] mt-2 flex w-full items-center justify-center gap-1.5">
            {item.additionalData.stickers.map((sticker, stickerIndex) => (
              <Imgproxy
                src={sticker.imageUrl}
                alt={sticker.name}
                key={stickerIndex}
                className="size-6"
                crop={{
                  width: 100,
                  height: 100,
                }}
              />
            ))}
          </div>
        )}

        {/* Gold Animation with DotLottie - only for gold winning items */}
        {isGoldItem && (
          <>
            {!isWinning && (
              <MotionImage
                src={item.imageUrl}
                alt={`${item.name} skin`}
                fill
                preload
                className="absolute object-contain drop-shadow-lg aspect-square"
                draggable={false}
                variants={IMAGE_VARIANTS}
                animate={currentVariant}
                initial="inactive"
              />
            )}
            <video
              ref={videoRef}
              src="/assets/battles/gold.webm"
              preload="auto"
              playsInline
              muted
              className="absolute size-[200px] !bg-transparent"
              onLoadedMetadata={(e) => {
                e.currentTarget.currentTime = 0;
              }}
              onEnded={(e) => {
                e.currentTarget.currentTime = 0;
                e.currentTarget.pause();
              }}
              onPlay={() => {
                soundManager.play(SOUND_KEYS.GOLD_SPIN);
              }}
            />
          </>
        )}

        {/* Main item image - render for non-gold items or gold non-winning items */}
        {!isGoldItem && (
          <MotionImage
            src={item.imageUrl}
            alt={`${item.name} skin`}
            fill
            className="absolute object-contain drop-shadow-2xl"
            draggable={false}
            variants={IMAGE_VARIANTS}
            animate={currentVariant}
            initial="inactive"
          />
        )}
      </div>
    );
  },
);

SpinItem.displayName = "SpinItem";

export default SpinItem;

export type { SpinItemRefHandle };
