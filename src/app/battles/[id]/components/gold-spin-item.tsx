import Image from "next/image";
import { useEffect, useState } from "react";
import { twMerge } from "tailwind-merge";

import { SpriteSheetAnimation } from "@/components/sprite-sheet-animation";
interface GoldenSpinItemProps {
  highlightItem: boolean;
  isActive: boolean;
}

export const GoldenSpinItem: React.FC<GoldenSpinItemProps> = ({
  highlightItem,
  isActive,
}) => {
  const isWinningTransition = highlightItem;
  const [animate, setAnimate] = useState(false);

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
          "relative z-10 flex size-[160px] items-center justify-center overflow-hidden transition-all duration-200",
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
        "relative z-10 flex size-[160px] h-full items-center justify-center transition-all duration-200",
        animate && "scale-25",
      )}
    >
      <SpriteSheetAnimation
        frameDuration={14}
        height={160}
        location={"https://cdn.csgold.bet/assets/v2/logo_sprite.png"}
        startFrame={0}
        totalFrames={150}
        isLooping={false}
        width={160}
        rows={14}
        columns={11}
      />
    </div>
  );
};
