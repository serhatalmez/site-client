"use client";

import { Trans } from "@lingui/react/macro";
import { useQuery } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { useShallow } from "zustand/react/shallow";

import BattleTile from "@/app/battles/components/battle-tile";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/carousel";
import { useDeviceSize } from "@/features/app/hooks/useMobile";
import { useAppStore } from "@/features/app/store";
import { BATTLES_QUERY_KEYS } from "@/features/battles/constants";
import { getActiveBattles } from "@/features/battles/domain";
import { useLeaderboardStore } from "@/features/leaderboard/store";
import DiamondsLogo from "@/icons/diamonds.svg";
import { cn } from "@/lib/utils";
import CarouselCard from "./carousal-card";
import EventCard from "./event-card";
import { default as GameCard, default as GameCardThemeC } from "./gamecard";
import { CreatorLeaderboard } from "./landing-leaderboard";
import WinsFeed from "./wins-feed";

const CDN_URL = "https://cdn.csgold.bet/assets/v2/landing/";

const gameLinks = [
  {
    name: "Dice",
    imagePath: "/assets/house_games/dice.webp",
    path: "/dice",
  },
  {
    name: "Spin",
    imagePath: "/assets/house_games/spin.webp",
    path: "/spin",
  },
  {
    name: "Mines",
    imagePath: "/assets/house_games/mines.webp",
    path: "/mines",
  },
  {
    name: "Battles",
    imagePath: "/assets/house_games/battles.webp",
    path: "/battles",
  },
  {
    name: "Cases",
    imagePath: "/assets/house_games/cases.webp",
    path: "/cases",
  },

  {
    name: "Upgrader",
    imagePath: "/assets/house_games/upgrader.webp",
    path: "/upgrader",
  },
  {
    name: "Sports",
    imagePath: "/assets/house_games/sports.webp",
    path: "/match-betting",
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

const LandingTheme = ({ useAlternative = false }: LandingProps) => {
  const { isMobile } = useDeviceSize();

  const { me } = useAppStore(
    useShallow((state) => ({
      me: state.me,
    })),
  );

  const { data } = useQuery({
    queryKey: [BATTLES_QUERY_KEYS.GET_ACTIVE_BATTLES, "createdAt", "desc"],
    queryFn: async () => {
      return await getActiveBattles("createdAt", "desc");
    },
  });

  const { leaderboardEndDate } = useLeaderboardStore(
    useShallow((state) => ({
      leaderboardEndDate: state.leaderboardEndDate,
    })),
  );

  const battles = data?.data?.slice(0, 3) || [];
  return (
    <div className="relative flex w-full flex-col gap-8">
      {!me && (
        <div className="flex w-full flex-col items-center justify-center gap-6 pb-4">
          <DiamondsLogo className="size-16 md:size-20 lg:size-24" />
          <span className="text-3xl font-bold text-light-1">
            New Times, Different Odds
          </span>
          <span className="text-light-3 text-base font-semibold">
            CSGODiamonds is back! New ownership merging nostalgia with the best
            playing experience.
          </span>
        </div>
      )}

      <WinsFeed />
      <div className="pt-4">
        <div className="flex h-[183px] w-full items-center gap-2.5">
          <CarouselCard variant="welcome" />
          <CarouselCard variant="sportsBetting" />
          {/* <CarouselCard
            mode="carousel"
            carouselContent={["welcome", "sportsBetting"]}
          /> */}
        </div>

        <div className="mt-4 flex h-2 w-full justify-center gap-2 md:hidden">
          {Array.from({ length: 3 }).map((_, index) => (
            <button
              key={index}
              className={cn("h-2 w-2 rounded-full bg-gray-500 opacity-50")}
            />
          ))}
        </div>
      </div>

      <div className="relative flex h-max flex-col gap-4">
        <p className="font-semibold text-light-3 text-sm">
          <Trans id="landing.title.1.theme-c">Games</Trans>
        </p>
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
                      title={game.name}
                    />
                  </CarouselItem>
                ),
              )}
            </CarouselContent>
            <CarouselPrevious className="left-0" />
            <CarouselNext className="right-0" />
          </Carousel>
        ) : (
          <div className="flex flex-col gap-3 rounded md:flex-row">
            {(useAlternative ? alternativeGameLinks : gameLinks).map(
              (game, index) => (
                <GameCard
                  key={index}
                  title={game.name}
                  path={game.path}
                  imagePath={game.imagePath}
                />
              ),
            )}
          </div>
        )}
      </div>
      <div className="relative flex h-max flex-col gap-4">
        <p className="font-semibold text-light-3 text-sm">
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
      <div className="relative flex h-max flex-col gap-6">
        <p className="font-semibold text-light-3 text-sm">
          <Trans id="landing.title.2.theme-c">Events</Trans>
        </p>
        <div className="grid h-[186px] w-full grid-cols-3 items-center gap-2.5">
          <EventCard
            cardVariant="daily"
            leaderboardEndDate={leaderboardEndDate}
          />
          <EventCard
            cardVariant="weekly"
            leaderboardEndDate={leaderboardEndDate}
          />
        </div>
      </div>
      <CreatorLeaderboard />
    </div>
  );
};

export default LandingTheme;
