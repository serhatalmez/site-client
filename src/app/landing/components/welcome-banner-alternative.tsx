import Image from "next/image";
import React, { createElement, useEffect, useRef } from "react";

import { Button } from "@/components/ui/button";
import { useDeviceSize } from "@/features/app/hooks/useMobile";
import NoPurchase from "@/icons/no_purchase.svg";
import RewardsBonusesIcon from "@/icons/rewards_bonuses.svg";
import SteamNew from "@/icons/steam_new.svg";
import TicketYellowIcon from "@/icons/ticketYellow.svg";
import TipRainIcon from "@/icons/tip-rain.svg";
const CarousalData = [
  {
    name: "Rain Drops",
    icon: TipRainIcon,
    description: "Join in on active rains & win free coins",
  },
  {
    name: "Raffle Events",
    icon: TicketYellowIcon,
    description: "Join in on active rains & win free coins",
  },
  {
    name: "Daily Giveaways",
    icon: RewardsBonusesIcon,
    description: "Join in on active rains & win free coins",
  },
];

const WelcomeBannerAlternative = () => {
  const [mobileActiveElement, setMobileActiveElement] = React.useState(0);
  const progressBarRef = useRef<HTMLDivElement>(null);

  const { isMobile } = useDeviceSize();

  // +1 to the current active element and reset to 0 if it exceeds the length of the array every 5 seconds for mobile
  // and timerWidth (0-100) to show progress of the timer
  useEffect(() => {
    if (isMobile) {
      let count = 0;
      const timer = setInterval(() => {
        count++;
        if (count > 100) {
          count = 0;
          setMobileActiveElement((prev) =>
            prev + 1 >= CarousalData.length ? 0 : prev + 1,
          );
        }
        if (progressBarRef.current) {
          progressBarRef.current.style.width = `${count}%`;
        }
      }, 50);

      return () => {
        clearInterval(timer);
      };
    }

    return () => {};
  }, [isMobile]);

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
              <NoPurchase className="size-5 text-[#707689]" />
              <div className="text-sm font-medium text-[#707689] md:text-base">
                No Purchase Required
              </div>
            </div>
          </div>
          <Button className="h-8 w-24">
            <SteamNew className="text-[#13141B]" />
            Login
          </Button>
        </div>
        <Image
          src="https://cdn.csgold.bet/assets/v2/landing/alternative-artwork.png"
          alt="affiliates-banner"
          className="md:hidden"
          width={112}
          height={128}
        />
      </div>
      <div className="flex h-full items-center gap-2">
        {!isMobile ? (
          <>
            {CarousalData.map((data, index) => (
              <div
                key={index}
                className="flex h-full w-52 flex-col justify-between rounded bg-dark-secondary px-6 py-5"
              >
                <div className="flex items-center gap-2.5">
                  <data.icon className="text-yellow-2" />
                  <div className="font-medium text-white">{data.name}</div>
                </div>
                <div className="text-sm font-light text-[#707689]">
                  {CarousalData[mobileActiveElement].description}
                </div>
              </div>
            ))}
          </>
        ) : (
          <div className="flex size-full flex-col justify-between gap-6 rounded bg-dark-secondary px-6 py-5">
            <div className="flex flex-col justify-between gap-4">
              <div className="flex items-center gap-2.5">
                {createElement(CarousalData[mobileActiveElement].icon, {
                  className: "text-yellow-2 size-4",
                })}
                <div className="font-medium text-white">
                  {CarousalData[mobileActiveElement].name}
                </div>
              </div>
              <div className="text-sm font-light text-[#707689]">
                {CarousalData[mobileActiveElement].description}
              </div>
            </div>
            <div className="h-1 w-full rounded bg-gray-secondary">
              <div
                className="h-full rounded bg-gray-extra-light"
                ref={progressBarRef}
              />
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WelcomeBannerAlternative;
