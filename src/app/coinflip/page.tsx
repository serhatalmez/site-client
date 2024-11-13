"use client";

import { SpriteSheetAnimation } from "@/components/SpriteSheetAnimation";

const Coinflip = () => {
  // CT Side (YELLOW) https://csgoempire.com/assets/coin-ct-004-BwH4oBJ8.png
  // T Side (WHITE) https://csgoempire.com/assets/coin-t-004-CQfOgWbU.png
  return (
    <SpriteSheetAnimation
      frameDuration={20}
      height={248}
      location="https://csgoempire.com/assets/coin-ct-004-BwH4oBJ8.png"
      startFrame={0}
      totalFrames={51}
      width={248}
      isLooping={true}
    />
  );
};

export default Coinflip;
