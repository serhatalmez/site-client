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
import GiftFilled from "@/icons/gift_filled.svg";
import CsgoldVector from "@/icons/logo.svg";
import Sparkle from "@/icons/sparkle.svg";
import StarFolder from "@/icons/star_folder.svg";
import { cn } from "@/lib/utils";
import { settings } from "@/utils/settings";
import GameCard from "./gamecard";
import { CreatorLeaderboard } from "./landing-leaderboard";
import WelcomeBanner from "./welcome-banner";
import WelcomeBannerAlternative from "./welcome-banner-alternative";

const CDN_URL = "https://cdn.csgold.bet/assets/v2/landing/";

const annoucementData = [
  // {
  //   name: <Trans id="landing.sports_betting">Sports Betting</Trans>,
  //   icon: <Sports />,
  //   image: "sports-betting.webp",
  //   label: <Trans id="landing.sports_betting.label">Now Live</Trans>,
  //   colors: "bg-light-blue/20 text-light-blue",
  //   link: "/sports-betting",
  // },
  {
    name: <Trans id="landing.vip_rewards">VIP Rewards</Trans>,
    icon: <StarFolder />,
    image: "vip-rewards.webp",
    label: <Trans id="landing.vip_rewards.label">Exclusive</Trans>,
    colors: "bg-yellow-2/20 text-yellow-2",
    link: "/rewards",
  },
  {
    name: <Trans id="landing.leaderboard">Leaderboard</Trans>,
    icon: <GiftFilled />,
    label: <Trans id="landing.leaderboard.label">Bonus</Trans>,
    image: "leaderboard.webp",
    colors: "bg-light-blue/20 text-light-blue",
    link: "/leaderboard",
  },
  {
    name: <Trans id="landing.mines">Mines</Trans>,
    icon: <Sparkle />,
    image: "mines.webp",
    label: <Trans id="landing.mines.label">Now live</Trans>,
    colors: "bg-green-1/20 text-green-1",
    link: "/mines",
  },
];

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

const Landing = ({ useAlternative = false }: LandingProps) => {
  const router = useRouter();
  const { me } = useAppStore(useShallow((state) => ({ me: state.me })));
  const { isMobile } = useDeviceSize();

  return (
    <div className="relative flex w-full flex-col gap-8">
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
            {annoucementData.map((data, index) => (
              <CarouselItem
                key={index}
                className="relative basis-full cursor-pointer text-white transition-transform duration-300 md:basis-1/2 md:hover:-translate-y-3 lg:basis-1/3"
                onClick={() => router.push(data.link)}
              >
                {settings.eventMode === "xmas" && (
                  <>
                    {index === 0 && (
                      <ConfigurableSnow
                        variant="4"
                        size="small"
                        className="absolute top-1 left-3 z-0 -translate-y-1/2"
                      />
                    )}
                  </>
                )}
                <Imgproxy
                  src={CDN_URL + data.image}
                  alt={index.toString()}
                  width={418}
                  height={195}
                  className="w-full object-contain"
                />

                <div
                  className={cn(
                    "flex items-center gap-2 text-base font-semibold py-2 px-4 rounded-md w-max absolute z-10 top-5 left-10",
                    data.colors,
                  )}
                >
                  {data.icon}
                  <span>{data.label}</span>
                </div>
                <span className="absolute bottom-5 left-10 text-2xl font-bold">
                  {data.name}
                </span>
              </CarouselItem>
            ))}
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

      {useAlternative ? (
        me ? (
          <WelcomeBanner />
        ) : (
          <WelcomeBannerAlternative />
        )
      ) : (
        <WelcomeBanner />
      )}

      <div className="relative flex h-max flex-col gap-6">
        <div className="relative z-10 flex items-center gap-1.5 font-semibold text-light-2">
          <CsgoldVector className="size-[14px]" />
          <span className="uppercase">
            <Trans id="landing.title.1">House Games</Trans>
          </span>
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
      {/* <div className="relative flex h-max flex-col gap-6">
        <div className="relative z-10 flex items-center gap-1.5 font-semibold text-light-2">
          <span className="uppercase">
            <Trans id="landing.live_drops.title">Live Drops</Trans>
          </span>
        </div>
        <WinsFeed />
      </div> */}
      <CreatorLeaderboard />
    </div>
  );
};

export default Landing;
