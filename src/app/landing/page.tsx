"use client";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import { twMerge } from "tailwind-merge";

import DisplayUser from "@/components/display-user";
import TiltCard from "@/components/tilt-card";
import { Divider } from "@/components/ui/divider";
import { Icons } from "@/constants/icons";
import { getCreatorLeaderboard } from "@/features/leaderboard/domain";
import { commafy } from "@/utils/commafy";

import AnnouncementBanner from "./components/announcement-banner";
import { Carousel, CarouselContent, CarouselItem, CarouselNext, CarouselPrevious } from "@/components/carousel";

const url = "https://cdn.csgold.bet/assets/v2/landing/";

const annoucementData = [
  {
    title: "Brand new vip rewards!",
    content:
      "Discover industry leading rewards with lossback, refills, deposit bonuses and much more!",
    color: "#C159F2",
    img: "vip-banner.webp",
  },
  {
    title: "New cases just dropped!",
    content:
      "Check out the fresh colllection of cases now avaliable. Unbox incredible surprises and make every spin count!",
    color: "#004AEB",
    img: "new-cases-banner.webp",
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
interface GameCardProps {
  index: number;
  game: IGame;
}

interface IGame {
  name: string;
  img: string;
  link: string;
  tag: string;
  color: string;
}

const GameCard = ({ index, game }: GameCardProps) => {
  return (
    <Link
      href={game.link}
      className={twMerge(
        "relative flex max-h-[234px] max-w-[172px] cursor-pointer items-center justify-center  rounded-md  group-hover:animate-pulse hover:[&_div_span]:scale-110 ",
      )}
    >
      <TiltCard color={game.color}>
        <Image
          src={url + game.img + "?v=2.5"}
          alt={game.name}
          width={172}
          height={234}
          className="h-[234px] w-[172px] rounded-md"
        />
      </TiltCard>
      <div className="absolute flex flex-col items-center justify-end text-white uppercase pointer-events-none bottom-5">
        <span className="text-xl font-bold">{game.name}</span>
        <span className="text-[10px]">{game.tag}</span>
      </div>
    </Link>
  );
};

interface IPerticipant {
  displayName: string;
  avatar: string;
  totalAmount: number;
  isAnon: boolean;
}

const createParticipantEntry = (index: number, item: IPerticipant) => {
  const numSuffix = (number: number) => {
    // Convert the number to a string to easily check the last digits
    const numStr = number.toString();
    const lastDigit = numStr.slice(-1);
    const lastTwoDigits = numStr.slice(-2);

    if (
      lastTwoDigits === "11" ||
      lastTwoDigits === "12" ||
      lastTwoDigits === "13"
    ) {
      return `${number}th`;
    } else {
      switch (lastDigit) {
        case "1":
          return `${number}st`;
        case "2":
          return `${number}nd`;
        case "3":
          return `${number}rd`;
        default:
          return `${number}th`;
      }
    }
  };

  return (
    <div
      key={index}
      className="flex items-center justify-between w-full gap-6 p-4 mb-4 overflow-hidden font-medium text-white rounded-md bg-gray-secondary shadow-lb-entries max-md:gap-0"
    >
      <div className="w-1/4 max-md:w-[10px]">
        <div className="text-foreground">{numSuffix(index + 1)}</div>
      </div>
      <div className="flex w-1/4 overflow-x-auto max-md:1/2">
        <DisplayUser
          user={{
            displayName: item.displayName,
            avatar: item.avatar,
            currentLevel: {
              Level: 5,
              Tier: "Gladiator",
            },
          }}
        />
      </div>
      <div className="flex items-center w-1/4 gap-2 max-md:1/3">
        <Icons.Coin className="size-4 max-md:hidden" />
        <div>{commafy(parseInt(item.totalAmount.toString()))}</div>
      </div>
      <div className="w-1/4 text-right max-md:hidden">
        <div className="flex items-center justify-end gap-2 text-sm">
          <Icons.Coin />
          {/* {commafy(item.isAnon ? 0 : 1000)} */}
          69
        </div>
      </div>
    </div>
  );
};

const CreatorLeaderboard = () => {
  const [perticipants, setPerticipants] = useState<IPerticipant[]>([]);

  const getData = async () => {
    // getCreatorLeaderboard().then((res) => {});
    await getCreatorLeaderboard().then((res) => {
      setPerticipants(res);
    });
  };

  useEffect(() => {
    getData();
  }, []);
  const totalValue = useMemo(() => {
    return perticipants.reduce(
      (acc, item) => acc + parseInt(item.totalAmount.toString()),
      0,
    );
  }, [perticipants]);

  // console.log(getData());

  return (
    <div className="flex flex-col w-full gap-4 mt-16">
      <div className="flex items-center justify-between w-full gap-4 max-md:flex-wrap">
        <div className="flex gap-2">
          <span className="text-lg font-medium text-white">
            Creator Leaderboard
          </span>
          <span className="flex items-center gap-1 px-2 text-xs font-medium uppercase rounded-md bg-gray-secondary text-gold-main">
            <div className="before:contents[''] relative flex size-2 items-center justify-center rounded-full bg-gold-main/50 before:absolute before:size-1 before:rounded-full before:bg-gold-main"></div>{" "}
            Live
          </span>
        </div>
        <div className="flex items-center gap-8 max-md:gap-2">
          <div className="flex items-center gap-4 px-3 py-2 text-sm font-semibold text-white border rounded-md border-modal-b bg-gray-main max-md:text-xs">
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
          <div className="flex items-center gap-2 px-4 py-2 text-sm font-semibold text-white rounded-md bg-gray-secondary shadow-lb-entries">
            <span className="text-gold-main">DAILY</span>
            <span>0:34</span>
          </div>
        </div>
      </div>
      <div className="w-full px-4 rounded-md bg-sidebar">
        <div className="w-full min-w-full border-spacing-8">
          <div className="flex justify-between px-6 py-3 text-xs font-medium tracking-wider text-gray-500 uppercase max-md:px-2">
            <div className="w-1/4 max-md:1/3">Rank</div>
            <div className="w-1/4 max-md:1/3">Creator</div>
            <div className="w-1/4 max-md:1/3">Total Points</div>
            <div className="w-1/4 text-right max-md:hidden">Prize</div>
          </div>

          {perticipants &&
            perticipants.map((item, index) =>
              createParticipantEntry(index, item),
            )}
        </div>
      </div>
    </div>
  );
};

const Landing = () => {
  return (
    <div className="w-full main-padding">
      <div className="flex justify-between w-full gap-8 overflow-x-auto overflow-y-hidden max-md:hidden">
        {annoucementData.map((data, index) => (
          <AnnouncementBanner
            key={index}
            title={data.title}
            content={data.content}
            color={data.color}
            img={url + data.img}
          />
        ))}
      </div>
      <Carousel className="hidden max-md:block">
          <CarouselContent>
            {annoucementData.map((data, index) => (
              <CarouselItem>
                <AnnouncementBanner
                key={index}
                title={data.title}
                content={data.content}
                color={data.color}
                img={url + data.img}
              />

            </CarouselItem>
          ))}

          </CarouselContent>
            <CarouselPrevious className="top-auto left-auto right-1/2 -bottom-16"/>
            <CarouselNext className="top-auto right-auto left-1/2 -bottom-16"/>

      </Carousel>
      <div className="flex flex-col gap-4 mt-16">
        <div className="flex items-center gap-1 text-lg font-medium text-white">
          <span>House Games</span>
          <Icons.CsgoldVector className="size-6 text-gold-main" />
        </div>
        <div className="flex justify-between gap-6 py-4 overflow-x-auto overflow-y-hidden max-md:gap-2">
          {gameLinks.map((game, index) => (
            <GameCard
              index={index}
              game={game}
              key={"game-card-" + game.name}
            />
          ))}
          <EmptyCard />
        </div>
      </div>
      <CreatorLeaderboard />
    </div>
  );
};

export default Landing;
