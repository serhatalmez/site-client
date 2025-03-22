import Image from "next/image";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
const WelcomeBannerAlternative = () => {
  const [mobileActiveElement, setMobileActiveElement] = useState(0);

  return (
    <div className="relative flex w-full flex-col items-center justify-between gap-6 rounded border border-white/10 bg-affiliates-banner p-6 md:h-44 md:flex-row md:gap-0 md:pl-56">
      <div className="absolute -top-4 left-8 hidden h-[calc(100%+16px)] w-40 md:block">
        <Image
          src="https://cdn.csgold.bet/assets/v2/landing/alternative-artwork.png"
          alt="affiliates-banner"
          fill
        />
      </div>
      <div className="flex items-center justify-between">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <div className="text-xl font-medium text-white">
              Play For Free Today
            </div>
            <div className="flex items-center gap-2.5">
              <Icons.NoPurchase className="size-5 text-[#707689]" />
              <div className="text-sm font-medium text-[#707689] md:text-base">
                No Purchase Required
              </div>
            </div>
          </div>
          <Button className="h-8 w-24">
            <Icons.SteamNew className="text-[#13141B]" />
            Login
          </Button>
        </div>
        <Image
          src="https://cdn.csgold.bet/assets/v2/landing/alternative-artwork.png"
          alt="affiliates-banner"
          width={112}
          height={128}
        />
      </div>
      <div className="flex h-full items-center gap-2">
        <div className="flex h-full w-52 flex-col justify-between rounded bg-dark-secondary p-6">
          <div className="flex items-center gap-2.5">
            <Icons.TipRain className="text-gold-main" />
            <div className="font-medium text-white">Rain Drops</div>
          </div>
          <div className="text-sm font-light text-[#707689]">
            Join in on active rains & win free coins
          </div>
        </div>
        <div className="flex h-full w-52 flex-col justify-between rounded bg-dark-secondary p-6">
          <div className="flex items-center gap-2.5">
            <Icons.TicketYellow className="text-gold-main" />
            <div className="font-medium text-white">Raffle Events</div>
          </div>
          <div className="text-sm font-light text-[#707689]">
            Join in on active rains & win free coins
          </div>
        </div>
        <div className="flex h-full w-52 flex-col justify-between rounded bg-dark-secondary p-6">
          <div className="flex items-center gap-2.5">
            <Icons.RewardsBonuses className="text-gold-main" />
            <div className="font-medium text-white">Daily Giveaways</div>
          </div>
          <div className="text-sm font-light text-[#707689]">
            Join in on active rains & win free coins
          </div>
        </div>
      </div>
    </div>
  );
};

export default WelcomeBannerAlternative;
