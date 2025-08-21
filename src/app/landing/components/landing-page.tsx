"use client";

import { Trans } from "@lingui/react/macro";
import Autoplay from "embla-carousel-autoplay";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React from "react";
import { useShallow } from "zustand/react/shallow";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/carousel";
import CSGoldDesc from "@/components/info-more";
import CSGoldDescAlt from "@/components/info-more-alternative";
import { useDeviceSize } from "@/features/app/hooks/useMobile";
import { useAppStore } from "@/features/app/store";
import CsgoldVector from "@/icons/csgold_vector.svg";
import GiftFilled from "@/icons/gift_filled.svg";
import Sparkle from "@/icons/sparkle.svg";
import StarFolder from "@/icons/star_folder.svg";
import { cn } from "@/lib/utils";

import { CreatorLeaderboard } from "./creator-leaderboard";
import GameCard from "./gamecard";
import WelcomeBanner from "./welcome-banner";
import WelcomeBannerAlternative from "./welcome-banner-alternative";
import WinsFeed from "./wins-feed";

const CDN_URL = "https://cdn.csgold.bet/assets/v2/landing/";

const annoucementData = [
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
    label: <Trans id="landing.mines.label">New</Trans>,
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
    <div className="main-padding relative mt-[-16px] flex w-full flex-col gap-8">
      <div className="pointer-events-none absolute -left-10 top-0 z-0 hidden -rotate-6 md:block">
        <Image
          src="/assets/summer/palm-tree.webp"
          alt="Palm tree decoration"
          width={94}
          height={140}
        />
      </div>

      <div className="pointer-events-none absolute right-52 top-1/4 z-0 hidden -translate-y-1/2 md:block">
        <Image
          src="/assets/summer/palm-tree.webp"
          alt="Palm tree decoration"
          width={203}
          height={302}
          className=""
          style={{ transform: "rotate(28deg)" }}
        />
      </div>
      <div className="overflow-x-hidden pt-4">
        <Carousel
          opts={{
            loop: true,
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
                <Image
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

      <div className="relative flex h-max flex-col gap-3">
        <div className="pointer-events-none absolute left-48 z-0 hidden md:block">
          <Image
            src="/assets/summer/Floater.webp"
            alt="Floater decoration"
            width={96}
            height={76}
            className=""
          />
        </div>

        <div className="relative z-10 flex items-center gap-1.5 text-lg font-medium text-white">
          <CsgoldVector className="size-5 text-yellow-2" />
          <span>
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
      <WinsFeed />
      <CreatorLeaderboard />
      {useAlternative ? <CSGoldDescAlt /> : <CSGoldDesc />}
    </div>
  );
};

export default Landing;
