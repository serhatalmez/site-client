import Image from "next/image";

import { SpriteSheetAnimation } from "@/components/sprite-sheet-animation";
interface GoldenSpinItemProps {
  highlightItem: boolean;
}

export const GoldenSpinItem: React.FC<GoldenSpinItemProps> = ({
  highlightItem,
}) => {
  const isWinningTransition = highlightItem;

  if (!isWinningTransition) {
    return (
      <div className="relative z-10 flex size-[160px] items-center justify-center overflow-hidden">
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
    <div className="relative z-10 flex size-[160px] h-full items-center justify-center">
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
