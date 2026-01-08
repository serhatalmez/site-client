"use client";

import { Trans } from "@lingui/react/macro";
import Autoplay from "embla-carousel-autoplay";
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
import { Imgproxy } from "@/components/imgproxy";
import { ConfigurableSnow } from "@/components/snow-assets";
import { useDeviceSize } from "@/features/app/hooks/useMobile";
import { useAppStore } from "@/features/app/store";
import { BATTLES_QUERY_KEYS } from "@/features/battles/constants";
import { getActiveBattles } from "@/features/battles/domain";
import { SortOption } from "@/features/battles/types";
import DiamondsLogo from "@/icons/diamonds.svg";
import GiftFilled from "@/icons/gift_filled.svg";
import CsgoldVector from "@/icons/logo.svg";
import Sparkle from "@/icons/sparkle.svg";
import StarFolder from "@/icons/star_folder.svg";
import { cn } from "@/lib/utils";
import { settings } from "@/utils/settings";
import { useQuery } from "@tanstack/react-query";
import GameCard from "../gamecard";
import GameCardThemeC from "../gamecard-themeC";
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
  const getSortParams = (
    sortOption: SortOption,
  ): { sortBy: string; sortType: "asc" | "desc" } => {
    switch (sortOption) {
      case "LATEST":
        return { sortBy: "createdAt", sortType: "desc" };
      case "OLDEST":
        return { sortBy: "createdAt", sortType: "asc" };
      case "PRICE_DESC":
        return { sortBy: "joinCost", sortType: "desc" };
      case "PRICE_ASC":
        return { sortBy: "joinCost", sortType: "asc" };
      default:
        return { sortBy: "createdAt", sortType: "desc" };
    }
  };

  const sortParams = getSortParams("LATEST");

  const { data, isFetching: loadingActive } = useQuery({
    queryKey: [
      BATTLES_QUERY_KEYS.GET_ACTIVE_BATTLES,
      sortParams.sortBy,
      sortParams.sortType,
    ],
    queryFn: async () => {
      return await getActiveBattles(sortParams.sortBy, sortParams.sortType);
    },
  });

  const battles = data?.data?.slice(0, 3) || [];
  return (
    <div className="relative flex w-full flex-col gap-8">
      <div className="flex w-full pt-6 pb-8 gap-6 items-center justify-center flex-col">
        <DiamondsLogo className="size-16 md:size-20 lg:size-24" />
        <span className="text-light-1 font-bold text-3xl">
          New Times, Different Odds
        </span>
        <span className="text-themeC-2 font-semibold text-base">
          CSGODiamonds is back! New ownership merging nostalgia with the best
          playing experience.
        </span>
      </div>
      <div className="pt-4">
        <div className="flex items-center gap-2.5 w-full h-[183px]">
          <div className="bg-[#3D4853] border border-white/10 flex flex-col justify-between rounded-lg px-6 py-5 gap-6 w-full h-full">
            <div className="text-2xl text-themeC-2">Welcome</div>
          </div>
          <div className="bg-[#3D4853] border border-white/10 flex flex-col justify-between rounded-lg px-6 py-5 gap-6 w-full h-full">
            <div className="text-2xl text-themeC-2">Welcome</div>
          </div>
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
          <div className="flex flex-col gap-3 rounded md:flex-row">
            {(useAlternative ? alternativeGameLinks : gameLinks).map(
              (game, index) => (
                <GameCardThemeC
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
          <Trans id="landing.title.3.theme-c">Battles Highlights</Trans>
        </div>
        <div className="flex w-full flex-col gap-3">
          {battles.map((battle, index) => (
            <div key={`battle-${battle.id}-${index}`}>
              <BattleTile battle={battle} isHistory={false} />
            </div>
          ))}
        </div>
      </div>
      <div className="relative flex h-max flex-col gap-6">
        <div className="relative z-10 flex items-center gap-1.5 font-semibold text-light-2 text-xs">
          <Trans id="landing.title.2.theme-c">Events</Trans>
        </div>
        <div className="flex items-center gap-2.5 w-full h-[186px]">
          <div className="bg-[#3D4853] border border-white/10 flex flex-col justify-between rounded-lg px-6 py-5 gap-6 w-full h-full">
            <div className="text-2xl text-themeC-2">Welcome</div>
          </div>
          <div className="bg-[#3D4853] border border-white/10 flex flex-col justify-between rounded-lg px-6 py-5 gap-6 w-full h-full">
            <div className="text-2xl text-themeC-2">Welcome</div>
          </div>
          <div className="bg-[#3D4853] border border-white/10 flex flex-col justify-between rounded-lg px-6 py-5 gap-6 w-full h-full">
            <div className="text-2xl text-themeC-2">Welcome</div>
          </div>
        </div>
      </div>
      <CreatorLeaderboard />
    </div>
  );
};

export default LandingThemeC;
