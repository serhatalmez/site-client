import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { twMerge } from "tailwind-merge";
import { useShallow } from "zustand/react/shallow";

import { SpriteSheetAnimation } from "@/components/sprite-sheet-animation";
import { useAppStore } from "@/features/app/store";
interface GoldenSpinItemProps {
  highlightItem: boolean;
  isActive: boolean;
}

const SPRITE_SHEET = "https://cdn.csgold.bet/assets/v2/logo_sprite.png";

export const GoldenSpinItem: React.FC<GoldenSpinItemProps> = ({
  highlightItem,
  isActive,
}) => {
  const isWinningTransition = highlightItem;
  const [animate, setAnimate] = useState(false);
  const [spriteUrl, setSpriteUrl] = useState("");
  const { isMobile } = useAppStore(
    useShallow((state) => {
      return { isMobile: state.isMobile };
    }),
  );

  const useIsMobile = useMemo(() => {
    return isMobile ? 56 : 160;
  }, [isMobile]);

  useEffect(() => {
    const cacheSprites = async () => {
      const cache = await caches.open("gold-item-sprite");
      const isCached = await cache.match(SPRITE_SHEET);
      if (!isCached) {
        const response = await fetch(SPRITE_SHEET);
        await cache.put(SPRITE_SHEET, response);
      }
    };

    const loadSprite = async () => {
      const cache = await caches.open("gold-item-sprite");
      const response = await cache.match(SPRITE_SHEET);
      if (response) {
        const blob = await response.blob();
        setSpriteUrl(URL.createObjectURL(blob));
      } else {
        setSpriteUrl(SPRITE_SHEET);
      }
    };

    cacheSprites();
    if (isWinningTransition) {
      loadSprite();
    }
  }, [isWinningTransition]);

  useEffect(() => {
    if (isActive) {
      setAnimate(true);

      setTimeout(() => {
        setAnimate(false);
      }, 100);
    }
  }, [isActive]);

  if (!isWinningTransition) {
    return (
      <div
        className={twMerge(
          "relative z-10 flex size-[160px] max-md:size-14 items-center justify-center overflow-hidden transition-all duration-200",
          animate && "scale-125",
        )}
      >
        <Image
          fill
          src={
            "https://s3.us-east-1.amazonaws.com/cdn.csgold.bet/assets/v2/logo_sprite_inital.png"
          }
          alt="gold spin item"
        />
      </div>
    );
  }

  return (
    <div
      className={twMerge(
        "relative z-10 flex size-[160px] max-md:size-14 h-full items-center justify-center transition-all duration-200",
        animate && "scale-25",
      )}
    >
      <SpriteSheetAnimation
        frameDuration={6}
        location={spriteUrl}
        startFrame={0}
        totalFrames={165}
        isLooping={false}
        height={useIsMobile}
        width={useIsMobile}
        rows={14}
        columns={11}
      />
    </div>
  );
};
