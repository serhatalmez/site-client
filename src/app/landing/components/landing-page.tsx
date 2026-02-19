"use client";

import { Trans } from "@lingui/react/macro";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useShallow } from "zustand/react/shallow";

import BattleTile from "@/app/battles/components/battle-tile";
import { Carousel, CarouselContent, CarouselItem } from "@/components/carousel";
import { useDeviceSize } from "@/features/app/hooks/useMobile";
import { useAppStore } from "@/features/app/store";
import { BATTLES_QUERY_KEYS } from "@/features/battles/constants";
import { getActiveBattles } from "@/features/battles/domain";
import DiamondsLogo from "@/icons/diamonds.svg";
import { cn } from "@/lib/utils";
import CarouselCard from "./carousal-card";
import EventCard from "./event-card";
import { default as GameCard, default as GameCardThemeC } from "./gamecard";
import { CreatorLeaderboard } from "./landing-leaderboard";
import ProfileCard from "./profile-card";
import WinsFeed from "./wins-feed";

const CDN_URL = "https://cdn.csgold.bet/assets/v2/landing/";

const gameLinks = [
  {
    name: "Battles",
    imagePath: "/assets/house_games/battles.webp",
    path: "/battles",
  },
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
    path: "/cases",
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
    path: "/match-betting",
    mobileWeight: 0,
  },
];

const alternativeGameLinks = [
  {
    name: "Battles",
    imagePath: "/assets/house_games/battles.webp",
    path: "/battles",
  },
  {
    name: "Cases",
    imagePath: "/assets/house_games/cases.webp",
    path: "/cases",
    isComingSoon: false,
    mobileWeight: 0,
  },
  {
    name: "Battles",
    imagePath: "/assets/house_games/battles.webp",
    path: "/battles",
    mobileWeight: 99,
  },
];

interface LandingProps {
  useAlternative?: boolean;
}

const LandingTheme = ({ useAlternative = false }: LandingProps) => {
  const { me } = useAppStore(
    useShallow((state) => ({
      me: state.me,
    })),
  );

  const { isMobile } = useDeviceSize();

  const { data } = useQuery({
    queryKey: [BATTLES_QUERY_KEYS.GET_ACTIVE_BATTLES, "createdAt", "desc"],
    queryFn: async () => {
      return await getActiveBattles("createdAt", "desc");
    },
  });

  const battles = data?.data?.slice(0, 3) || [];
  return (
    <div className="relative flex w-full flex-col gap-8">
      {!me && (
        <div className="flex w-full flex-col items-center justify-center gap-6 pb-4">
          <DiamondsLogo className="size-16 md:size-20 lg:size-24" />
          <span className="text-3xl font-bold max-md:text-2xl max-md:text-center text-light-1">
            New Times, Different Odds
          </span>
          <span className="text-light-3 text-base font-semibold max-md:text-center max-md:text-sm">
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
        <CarouselCard variant="sportsBetting" className="max-md:hidden" />
        <div className="md:hidden w-full">
          <CarouselCard
            mode="carousel"
            carouselContent={
              me ? ["sportsBetting"] : ["welcome", "sportsBetting"]
            }
          />
        </div>
      </div>

      <div className="relative flex h-max flex-col gap-1">
        <p className="font-semibold text-light-3 text-xs">
          <Trans id="landing.title.1.theme-c">Games</Trans>
        </p>

        <Carousel disableSnap>
          <CarouselContent className="gap-2">
            {(useAlternative ? alternativeGameLinks : gameLinks)
              .sort((a, b) => (isMobile ? b.mobileWeight - a.mobileWeight : 0))
              .map((game, index) => (
                <CarouselItem key={index} className="flex-none !pt-2">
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
        <p className="font-semibold text-light-3 text-xs">
          <Trans id="landing.title.3.theme-c">Battles Highlights</Trans>
        </p>
        <div className="flex w-full flex-col gap-3">
          {battles.map((battle, index) => (
            <div key={`battle-${battle.id}-${index}`}>
              <BattleTile battle={battle} isHistory={false} />
            </div>
          ))}
        </div>
      </div>

      <CreatorLeaderboard />
    </div>
  );
};

export default LandingTheme;
