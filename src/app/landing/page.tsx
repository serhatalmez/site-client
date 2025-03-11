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
import { Icons } from "@/constants/icons";
import { useAppStore } from "@/features/app/store";
import { cn } from "@/lib/utils";

import { CreatorLeaderboard } from "./components/creator-leaderboard";
import GameCard from "./components/game-card";
import WelcomeBanner from "./components/welcome-banner";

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
    colors: "bg-gold-main/20 text-gold-main",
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
  {
    name: "Mines",
    icon: <Icons.Sparkle />,
    image: "mines.webp",
    label: "New",
    colors: "bg-light-green/20 text-light-green",
    link: "/mines",
  },
];

const gameLinks = [
  {
    name: "Plinko",
    img: "plinko.webp",
    link: "/plinko",
    tag: "House games",
    color: "#FF212199",
  },
  {
    name: "Roulette",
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
    name: " Coinflip",
    img: "coinflip.webp",
    link: "/coinflip",
    tag: "House games",
    color: "#FF972199",
  },
  {
    name: "Battles",
    img: "battles.webp",
    link: "/battles",
    tag: "House games",
    color: "#21FF9F99",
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

const Landing = () => {
  const router = useRouter();
  const { me } = useAppStore(
    useShallow((state) => ({
      me: state.me,
    })),
  );

  return (
    <div className="main-padding flex w-full flex-col gap-8 max-md:w-full">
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
              className="relative basis-full text-white md:basis-1/2 lg:basis-1/3"
              onClick={() => router.push(data.link)}
            >
              <Image
                src={CDN_URL + data.image}
                alt={data.name}
                width={410}
                height={192}
                className="w-full object-contain"
              />
              <Label label={data.label} colors={data.colors} icon={data.icon} />
              <span className="absolute bottom-5 left-10 text-2xl font-bold">
                {data.name}
              </span>
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious />
        <CarouselNext />
      </Carousel>

      <WelcomeBanner />

      <div className="flex h-max flex-col gap-3">
        <div className="flex items-center gap-1.5 text-lg font-medium text-white">
          <span>House Games</span>
          <Icons.CsgoldVector className="size-5 text-gold-main" />
        </div>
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
                className="h-max basis-1/2 xs:basis-1/3 sm:basis-1/4 md:basis-1/5 lg:basis-1/6"
              >
                <GameCard game={game} />
              </CarouselItem>
            ))}
          </CarouselContent>
          <CarouselPrevious />
          <CarouselNext />
        </Carousel>
        <div className="flex flex-wrap gap-2 overflow-x-auto overflow-y-hidden py-4">
          <div className="flex h-[234px] w-[172px] max-w-[172px] items-center justify-center rounded-md border border-gray-secondary max-lg:hidden">
            <Icons.CsgoldVector className="size-24 object-cover text-[#1E1F2A]" />
          </div>
        </div>
      </div>
      {me && <CreatorLeaderboard />}
    </div>
  );
};

export default Landing;
