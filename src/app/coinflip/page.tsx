"use client";

import { CoinflipCard } from "@/app/coinflip/components/Card";
import { Header } from "@/app/coinflip/components/Header";
import { useCoinflipContext } from "@/contexts/CoinflipContext";

const Coinflip = () => {
  // CT Side (YELLOW) https://csgoempire.com/assets/coin-ct-004-BwH4oBJ8.png
  // T Side (WHITE) https://csgoempire.com/assets/coin-t-004-CQfOgWbU.png
  const { activeCoinflips } = useCoinflipContext();

  return (
    <div className="flex w-full flex-col px-4 md:px-8 xl:px-24">
      <Header />

      <div className="mt-7">
        {activeCoinflips.map((coinflip) => (
          <CoinflipCard coinflip={coinflip} key={coinflip.id} />
        ))}
      </div>
    </div>
  );
};

// <SpriteSheetAnimation
//   frameDuration={20}
//   height={248}
//   location="https://csgoempire.com/assets/coin-ct-004-BwH4oBJ8.png"
//   startFrame={0}
//   totalFrames={51}
//   width={248}
//   isLooping={true}
// />

export default Coinflip;
