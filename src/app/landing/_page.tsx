"use client";

import { useMutation } from "@tanstack/react-query";
import { useEffect, useMemo, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/carousel";
import { Tabs } from "@/components/tabs";
import { Divider } from "@/components/ui/divider";
import { Icons } from "@/constants/icons";
import type { IParticipant } from "@/contexts/LeaderBoardContext/types";
import { getUsedAffiliateCode } from "@/features/affiliates/domain";
import { useAppStore } from "@/features/app/store";
import {
  getCreatorLeaderboard,
  getLeaderboard,
} from "@/features/leaderboard/domain";
import { useLeaderboardStore } from "@/features/leaderboard/store";
import { commafy } from "@/utils/commafy";

import { LeaderboardEntriesNormal } from "../leaderboard/components/other-entries";
import AnnouncementBanner from "./components/announcement-banner";
import GameCard from "./components/game-card";
import ParticipantEntry from "./components/participiant-entry";

const url = "https://cdn.csgold.bet/assets/v2/landing/";

const annoucementData = [
  {
    title: "Brand new vip rewards!",
    content:
      "Discover industry leading rewards with lossback, refills, deposit bonuses and much more!",
    color: "#C159F2",
    img: "vip-rewards.png",
    href: "/rewards",
  },
  {
    title: "New cases just dropped!",
    content:
      "Check out the fresh colllection of cases now avaliable. Unbox incredible surprises and make every spin count!",
    color: "#004AEB",
    img: "new-cases.png ",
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

const EmptyCard = () => {
  return (
    <div className="flex h-[234px] min-w-[172px] items-center justify-center rounded-md border border-gray-secondary max-lg:hidden">
      <Icons.CsgoldVector className="size-24 object-cover text-[#1E1F2A]" />
    </div>
  );
};

const CreatorLeaderboard = () => {
  const { me } = useAppStore(useShallow((state) => ({ me: state.me })));
  const [perticipants, setPerticipants] = useState<IParticipant[]>([]);
  const [haveUsedCode, setHaveUsedCode] = useState(false);
  const [currentTab, setCurrentTab] = useState("creator");
  const getUsedCode = async () => {
    if (!me) return;
    await getUsedAffiliateCode().then((res) => {
      if (res.data) {
        getData();
        setHaveUsedCode(true);
      }
    });
  };

  const getData = async () => {
    await getCreatorLeaderboard().then((res) => {
      setPerticipants(res.data.users);
    });
  };

  useEffect(() => {
    getUsedCode();
  }, []);
  const totalValue = useMemo(() => {
    return perticipants.reduce(
      (acc, item) => acc + parseInt(item.totalAmount.toString()),
      0,
    );
  }, [perticipants]);

  const { leaderboardEndDate } = useLeaderboardStore();

  const fetchLeaderboard = useMutation({
    mutationFn: getLeaderboard,
    mutationKey: ["GET_LEADERBOARD"],
    onSuccess: (data) => {
      useLeaderboardStore.setState({
        leaderboardEndDate: data.data.endDate,
      });
    },
  });

  const switchTab = (index: number) => {
    setCurrentTab(index === 0 ? "creator" : "general");

    if (index === 1) {
      fetchLeaderboard.mutate();
    }
  };

  return (
    <div className="mt-16 flex w-full flex-col gap-4">
      <div className="flex w-full items-center justify-between gap-4 max-md:flex-wrap">
        <div className="flex gap-2">
          <Tabs
            tabs={[
              {
                name: "Creator LB",
                icon: <Icons.Rewards />,
                content: null,
              },
              {
                name: "General LB",
                icon: <Icons.Leaderboard />,
                content: null,
              },
            ]}
            currentIndex={currentTab === "creator" ? 0 : 1}
            showContent={false}
            onTabChange={switchTab}
          />
        </div>
        <div className="flex items-center gap-8 max-md:gap-2">
          <div className="flex items-center gap-4 rounded-md border border-modal-b bg-gray-main px-3 py-2 text-sm font-semibold text-white max-md:text-xs">
            <span>Total Value</span>
            <Divider
              className=" [&>div:nth-child(1)]:bg-[#2B2E36]  [&>div:nth-child(2)]:bg-[#484D5B]  [&>div:nth-child(3)]:bg-[#2B2E36]"
              size={"sm"}
            />
            <span className="flex items-center gap-2 text-gold-main">
              <Icons.Coin className="size-5" />
              {commafy(totalValue)}
            </span>
          </div>
          <div className="flex items-center gap-2 rounded-md bg-gray-secondary px-4 py-2 text-sm font-semibold text-white shadow-lb-entries">
            <span className="text-gold-main">DAILY</span>
            <span>0:34</span>
          </div>
        </div>
      </div>
      <div className="w-full rounded-md bg-sidebar px-4">
        {currentTab === "creator" && (
          <div className="w-full min-w-full border-spacing-8">
            {haveUsedCode && (
              <div className="flex justify-between px-6 py-3 text-xs font-medium uppercase tracking-wider text-gray-500 max-md:px-2">
                <div className="max-md:1/3 w-1/4">Rank</div>
                <div className="max-md:1/3 w-3/4">Creator</div>
                <div className="max-md:1/3 w-1/4">Total Points</div>
                <div className="w-1/4 text-right max-md:hidden">Prize</div>
              </div>
            )}

            {haveUsedCode &&
              perticipants.length === 0 &&
              perticipants.map((item, index) => (
                <ParticipantEntry key={index} index={index} item={item} />
              ))}

            {!haveUsedCode && (
              <div className="flex w-full items-center justify-center py-4 text-white">
                <span>
                  Use a creator code to support your favorite creator!
                </span>
              </div>
            )}
          </div>
        )}
        {currentTab === "general" && (
          <div className="flex flex-col gap-3 py-4">
            <LeaderboardEntriesNormal size={10} />
          </div>
        )}
      </div>
    </div>
  );
};

const Landing = () => {
  return (
    <div className="main-padding w-full">
      <div className="flex w-full justify-between gap-8 overflow-x-auto overflow-y-hidden max-md:hidden">
        {annoucementData.map((data, index) => (
          <AnnouncementBanner
            key={index}
            title={data.title}
            content={data.content}
            color={data.color}
            img={url + data.img}
            href={data.href}
          />
        ))}
      </div>
      <Carousel className="hidden max-md:block">
        <CarouselContent>
          {annoucementData.map((data, index) => (
            <CarouselItem key={index}>
              <AnnouncementBanner
                title={data.title}
                content={data.content}
                color={data.color}
                img={url + data.img}
                href={data.href}
              />
            </CarouselItem>
          ))}
        </CarouselContent>
        <CarouselPrevious className="-bottom-16 left-auto right-1/2 top-auto" />
        <CarouselNext className="-bottom-16 left-1/2 right-auto top-auto" />
      </Carousel>
      <div className="mt-16 flex flex-col gap-4">
        <div className="flex items-center gap-1.5 text-lg font-medium text-white">
          <Icons.CsgoldVector className="size-5 text-gold-main" />
          <span>House Games</span>
        </div>
        <div className="flex justify-between gap-4 overflow-x-auto overflow-y-hidden py-4 max-md:gap-2">
          {gameLinks.map((game, index) => (
            <GameCard key={index} game={game} />
          ))}
          <EmptyCard />
        </div>
      </div>
      <CreatorLeaderboard />
    </div>
  );
};

export default Landing;
