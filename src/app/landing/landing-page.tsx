"use client";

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
import { Icons } from "@/constants/icons";
import { useAppStore } from "@/features/app/store";
import { cn } from "@/lib/utils";

import { CreatorLeaderboard } from "./components/creator-leaderboard";
import GameCard from "./components/game-card";
import GameCardAlternative from "./components/game-card-alternative";
import WelcomeBanner from "./components/welcome-banner";
import WelcomeBannerAlternative from "./components/welcome-banner-alternative";

const CDN_URL = "https://cdn.csgold.bet/assets/v2/landing/";

const annoucementData = [
  {
    name: "Case Drop",
    icon: <Icons.Sparkle />,
    image: "case-drop.webp",
    label: "New",
    colors: "bg-white/20 text-white",
    link: "/cases",
  },
  {
    name: "VIP Rewards",
    icon: <Icons.StarFolder />,
    image: "vip-rewards.webp",
    label: "Exclusive",
    colors: "bg-yellow-2/20 text-yellow-2",
    link: "/rewards",
  },
  {
    name: "Leaderboard",
    icon: <Icons.GiftFilled />,
    label: "Bonus",
    image: "leaderboard.webp",
    colors: "bg-light-blue/20 text-light-blue",
    link: "/leaderboard",
  },
  // {
  //   name: "Mines",
  //   icon: <Icons.Sparkle />,
  //   image: "mines.webp",
  //   label: "New",
  //   colors: "bg-light-green/20 text-light-green",
  //   link: "/mines",
  // },
];

const gameLinks = [
  // {
  //   name: "Plinko",
  //   img: "plinko.webp",
  //   link: "/plinko",
  //   tag: "House games",
  //   color: "#FF212199",
  // },
  {
    name: "Spin",
    img: "roulette.webp",
    link: "/spin",
    tag: "House games",
    color: "#E521FF99",
  },
  {
    name: "Cases",
    img: "cases.webp",
    link: "/cases",
    tag: "House games",
    color: "#2172FF99",
  },
  {
    name: "Battles",
    img: "battles.webp",
    link: "/battles",
    tag: "House games",
    color: "#21FF9F99",
  },
];

const alternativeGameLinks = [
  {
    name: "Case Battles",
    img: "battles-alternative.webp",
    link: "/battles",
    tag: "House games",
    color: "#FF7676",
    icon: Icons.Battles,
  },
  {
    name: "Cases",
    img: "cases-alternative.webp",
    link: "/cases",
    tag: "House games",
    color: "#7EAAE5",
    icon: Icons.Cases,
  },
];

interface LabelProps {
  label: string;
  colors: string;
  icon: React.ReactNode;
}

const Label: React.FC<LabelProps> = ({ label, colors, icon }) => (
  <div
    className={cn(
      "flex items-center gap-2 text-base font-semibold py-2 px-4 rounded-md w-max absolute z-10 top-5 left-10",
      colors,
    )}
  >
    {React.cloneElement(icon as React.ReactElement, { className: "size-4" })}
    <span>{label}</span>
  </div>
);

interface LandingProps {
  useAlternative?: boolean;
}

const Landing = ({ useAlternative = false }: LandingProps) => {
  const router = useRouter();
  const { me } = useAppStore(useShallow((state) => ({ me: state.me })));

  return (
    <div className="main-padding mt-[-16px] flex w-full flex-col gap-8">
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
                  alt={data.name}
                  width={418}
                  height={195}
                  className="w-full object-contain"
                />
                <Label
                  label={data.label}
                  colors={data.colors}
                  icon={data.icon}
                />
                <span className="absolute bottom-5 left-10 text-2xl font-bold">
                  {data.name}
                </span>
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
      </div>

      {useAlternative ? (
        <>{me ? <WelcomeBanner /> : <WelcomeBannerAlternative />}</>
      ) : (
        <WelcomeBanner />
      )}

      <div className="flex h-max flex-col gap-3 ">
        <div className="mb-[-16px] flex items-center gap-1.5 text-lg font-medium text-white">
          <Icons.CsgoldVector className="size-5 text-yellow-2" />
          <span>House Games</span>
        </div>
        {useAlternative ? (
          <div className="overflow-hidden">
            <div className="flex flex-col gap-4 rounded md:h-80 md:flex-row">
              {alternativeGameLinks.map((game, index) => (
                <GameCardAlternative key={index} game={game} />
              ))}
            </div>
          </div>
        ) : (
          <div className="overflow-x-hidden pt-4">
            <Carousel
              opts={{
                loop: true,
                align: "start",
                containScroll: "trimSnaps",
                skipSnaps: true,
              }}
              className="h-max"
            >
              <CarouselContent>
                {gameLinks.map((game, index) => (
                  <CarouselItem
                    key={index}
                    className="h-max basis-1/2 transition-transform duration-300 ease-out xs:basis-1/3 sm:basis-1/4 md:basis-1/5 md:hover:-translate-y-3 lg:basis-1/6"
                  >
                    <GameCard game={game} />
                  </CarouselItem>
                ))}
              </CarouselContent>
              <CarouselPrevious />
              <CarouselNext />
            </Carousel>
          </div>
        )}
      </div>
      <CreatorLeaderboard />
      {useAlternative ? <CSGoldDescAlt /> : <CSGoldDesc />}
    </div>
  );
};

export default Landing;
