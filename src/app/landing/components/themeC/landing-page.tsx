"use client";

import { Trans } from "@lingui/react/macro";
import Autoplay from "embla-carousel-autoplay";
import { useRouter } from "next/navigation";
import { useShallow } from "zustand/react/shallow";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/carousel";
import { Imgproxy } from "@/components/imgproxy";
import { ConfigurableSnow } from "@/components/snow-assets";
import { useDeviceSize } from "@/features/app/hooks/useMobile";
import { useAppStore } from "@/features/app/store";
import DiamondsLogo from "@/icons/diamonds.svg";
import GiftFilled from "@/icons/gift_filled.svg";
import CsgoldVector from "@/icons/logo.svg";
import Sparkle from "@/icons/sparkle.svg";
import StarFolder from "@/icons/star_folder.svg";
import { cn } from "@/lib/utils";
import { settings } from "@/utils/settings";
import GameCard from "../gamecard";
import { CreatorLeaderboard } from "../landing-leaderboard";
import WelcomeBanner from "../welcome-banner";
import WelcomeBannerAlternative from "../welcome-banner-alternative";

const CDN_URL = "https://cdn.csgold.bet/assets/v2/landing/";

const gameLinks = [
  {
    name: "Spin",
    imagePath: "/assets/house_games/spin.webp",
    path: "/spin",
  },
  {
    name: "Cases",
    imagePath: "/assets/house_games/cases.webp",
    path: "/cases",
  },
  {
    name: "Battles",
    imagePath: "/assets/house_games/battles.webp",
    path: "/battles",
  },
  {
    name: "Mines",
    imagePath: "/assets/house_games/mines.webp",
    path: "/mines",
  },
  {
    name: "Upgrader",
    imagePath: "/assets/house_games/upgrader.webp",
    path: "/upgrader",
  },
  {
    name: "Coming Soon",
    imagePath: "/assets/house_games/coming-soon.webp",
    path: "#",
    isComingSoon: true,
  },
];

const alternativeGameLinks = [
  {
    name: "Cases",
    imagePath: "/assets/house_games/cases.webp",
    path: "/cases",
    isComingSoon: false,
  },
  {
    name: "Battles",
    imagePath: "/assets/house_games/battles.webp",
    path: "/battles",
  },
];

interface LandingProps {
  useAlternative?: boolean;
}

const LandingThemeC = ({ useAlternative = false }: LandingProps) => {
  const router = useRouter();
  const { me } = useAppStore(useShallow((state) => ({ me: state.me })));
  const { isMobile } = useDeviceSize();

  return (
    <div className="relative flex w-full flex-col gap-8">
      <div className="flex w-full pt-6 pb-8 gap-6 items-center justify-center flex-col">
        <DiamondsLogo className="size-16 md:size-20 lg:size-24" />
        <span className="text-light-1 font-bold text-3xl">
          New Times, Different Odds
        </span>
        <span className="text-[#929EB7] font-semibold text-base">
          CSGODiamonds is back! New ownership merging nostalgia with the best
          playing experience.
        </span>
      </div>
      <div className="pt-4">
        <Carousel
          opts={{
            align: "start",
            containScroll: "trimSnaps",
            skipSnaps: true,
          }}
          plugins={[Autoplay({ delay: 20000 })]}
        >
          <CarouselContent>
            <CarouselItem className="relative basis-full p-6 py-8 w-full h-[162px] bg-[#3D4853] cursor-pointer text-white transition-transform duration-300 md:basis-1/1 md:hover:-translate-y-3 lg:basis-1/2">
              {settings.eventMode === "xmas" && (
                <ConfigurableSnow
                  variant="4"
                  size="small"
                  className="absolute top-1 left-3 z-0 -translate-y-1/2"
                />
              )}
              <span className="py-1 px-3 bg-[#BACEFF]/10 shadow-[inset_0px_1px_0_rgba(186,206,255,0.1)] rounded-xl text-[#BACEFF]">Welcome</span>
            </CarouselItem>
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>

        <div className="mt-4 flex h-2 w-full justify-center gap-2 md:hidden">
          {Array.from({ length: 3 }).map((_, index) => (
            <button
              key={index}
              className={cn("h-2 w-2 rounded-full bg-gray-500 opacity-50")}
            />
          ))}
        </div>
      </div>

      <div className="relative flex h-max flex-col gap-6">
        <div className="relative z-10 flex items-center gap-1.5 font-semibold text-xs text-light-2">
          <Trans id="landing.title.1.theme-c">Games</Trans>
        </div>
        {isMobile ? (
          <Carousel
            opts={{
              align: "start",
              containScroll: "trimSnaps",
              skipSnaps: true,
            }}
          >
            <CarouselContent>
              {(useAlternative ? alternativeGameLinks : gameLinks).map(
                (game, index) => (
                  <CarouselItem key={index} className="basis-6/6 sm:basis-1/3">
                    <GameCard
                      path={game.path}
                      imagePath={game.imagePath}
                      isComingSoon={game.isComingSoon}
                    />
                  </CarouselItem>
                ),
              )}
            </CarouselContent>
            <CarouselPrevious className="left-0" />
            <CarouselNext className="right-0" />
          </Carousel>
        ) : (
          <div className="flex flex-col gap-4 rounded md:flex-row">
            {(useAlternative ? alternativeGameLinks : gameLinks).map(
              (game, index) => (
                <GameCard
                  key={index}
                  path={game.path}
                  imagePath={game.imagePath}
                  isComingSoon={game.isComingSoon}
                />
              ),
            )}
          </div>
        )}
      </div>
      <div className="relative flex h-max flex-col gap-6">
        <div className="relative z-10 flex items-center gap-1.5 font-semibold text-light-2 text-xs">
          <Trans id="landing.title.2.theme-c">Events</Trans>
        </div>
      </div>
    </div>
  );
};

export default LandingThemeC;
