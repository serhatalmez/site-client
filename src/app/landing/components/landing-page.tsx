"use client";

import { Trans } from "@lingui/react/macro";
import { useQuery } from "@tanstack/react-query";
import { motion } from "framer-motion";
import { AnimatePresence } from "motion/react";
import { useRouter } from "next/navigation";
import { useShallow } from "zustand/react/shallow";

import BattleTile from "@/app/battles/components/battle-tile";
import { Carousel, CarouselContent, CarouselItem } from "@/components/carousel";
import { useDeviceSize } from "@/features/app/hooks/useMobile";
import { useAppStore } from "@/features/app/store";
import { BATTLES_QUERY_KEYS } from "@/features/battles/constants";
import { getBattleHighlights } from "@/features/battles/domain";
import DiamondsLogo from "@/icons/diamonds.svg";
import { cn } from "@/lib/utils";
import CarouselCard from "./carousal-card";
import EventCard from "./event-card";
import { default as GameCard, default as GameCardThemeC } from "./gamecard";
import { CreatorLeaderboard } from "./landing-leaderboard";
import ProfileCard from "./profile-card";
import WinsFeed from "./wins-feed";

const gameLinks = [
  {
    name: "Dice",
    imagePath: "/assets/house_games/dice.webp",
    path: "/dice",
    mobileWeight: 0,
  },
  {
    name: "Spin",
    imagePath: "/assets/house_games/spin.webp",
    path: "/spin",
    mobileWeight: 0,
  },
  {
    name: "Mines",
    imagePath: "/assets/house_games/mines.webp",
    path: "/mines",
    mobileWeight: 0,
  },
  {
    name: "Battles",
    imagePath: "/assets/house_games/battles.webp",
    path: "/battles",
    mobileWeight: 99,
  },
  {
    name: "Cases",
    imagePath: "/assets/house_games/cases.webp",
    path: "/cs2-cases",
    mobileWeight: 0,
  },
  {
    name: "Upgrader",
    imagePath: "/assets/house_games/upgrader.webp",
    path: "/upgrader",
    mobileWeight: 0,
  },
  {
    name: "Sports",
    imagePath: "/assets/house_games/sports.webp",
    path: "/sports",
    mobileWeight: 0,
  },
];

const alternativeGameLinks = [
  {
    name: "Battles",
    imagePath: "/assets/house_games/battles.webp",
    path: "/battles",
    mobileWeight: 99,
  },
  {
    name: "Upgrader",
    imagePath: "/assets/house_games/upgrader.webp",
    path: "/upgrader",
    mobileWeight: 0,
  },
  {
    name: "Cases",
    imagePath: "/assets/house_games/cases.webp",
    path: "/cases",
    mobileWeight: 0,
  },
];

interface LandingProps {
  useAlternative?: boolean;
}

const getBattleDelay = (index: number) => ((index % 10) + 1) * 0.1;

const LandingTheme = ({ useAlternative = false }: LandingProps) => {
  const { me } = useAppStore(
    useShallow((state) => ({
      me: state.me,
    })),
  );

  const { isMobile } = useDeviceSize();

  const { data } = useQuery({
    queryKey: [BATTLES_QUERY_KEYS.GET_BATTLE_HIGHLIGHTS],
    queryFn: async () => {
      return await getBattleHighlights();
    },
  });

  const battles = data?.data?.slice(0, 3) || [];

  return (
    <div className="relative flex w-full flex-col gap-8">
      {!me && (
        <div className="flex w-full flex-col items-center justify-center gap-6 pb-4">
          <DiamondsLogo className="size-16 md:size-20 lg:size-24" />
          <span className="text-3xl font-bold text-light-1 max-md:text-center max-md:text-2xl">
            New Times, Different Odds
          </span>
          <span className="text-base font-semibold text-light-3 max-md:text-center max-md:text-sm">
            CSGODiamonds is back! New ownership merging nostalgia with the best
            playing experience.
          </span>
        </div>
      )}

      <WinsFeed />

      <div className="flex w-full items-center gap-3 max-md:flex-col">
        {me ? (
          <ProfileCard user={me} />
        ) : (
          <CarouselCard variant="welcome" className="max-md:hidden" />
        )}

        <CarouselCard
          mode="carousel"
          carouselContent={
            useAlternative
              ? ["leaderboard", "coldzera", "play_today", "proycon"]
              : [
                  "sports_betting",
                  "leaderboard",
                  "coldzera",
                  "play_today",
                  "proycon",
                ]
          }
        />
      </div>

      <div className="relative flex h-max flex-col gap-1">
        <p className="text-xs font-semibold text-light-3">
          <Trans id="landing.title.1.theme-c">Games</Trans>
        </p>

        <Carousel disableSnap>
          <CarouselContent className="gap-2">
            {(useAlternative ? alternativeGameLinks : gameLinks)
              .sort((a, b) => (isMobile ? b.mobileWeight - a.mobileWeight : 0))
              .map((game, index) => (
                <CarouselItem key={index} className="flex-none pt-2!">
                  <GameCard
                    key={index}
                    title={game.name}
                    path={game.path}
                    imagePath={game.imagePath}
                  />
                </CarouselItem>
              ))}
          </CarouselContent>
        </Carousel>
      </div>
      <div className="relative flex h-max flex-col gap-3">
        <p className="text-xs font-semibold text-light-3">
          <Trans id="landing.title.3.theme-c">Battles Highlights</Trans>
        </p>
        <div className="flex w-full flex-col gap-3">
          <AnimatePresence mode="popLayout">
            {battles.map((battle, index) => (
              <motion.div
                key={battle.id}
                layout
                initial={{ opacity: 0, y: 48, scale: 0.9 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -48, scale: 1.1 }}
                transition={{
                  duration: 0.6,
                  type: "spring",
                  delay: getBattleDelay(index),
                }}
              >
                <BattleTile battle={battle} isHistory={false} />
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      <CreatorLeaderboard />
    </div>
  );
};

export default LandingTheme;
