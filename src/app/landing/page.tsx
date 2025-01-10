import Image from "next/image";
import Link from "next/link";
import { twMerge } from "tailwind-merge";

import DisplayUser from "@/components/display-user";
import TiltCard from "@/components/tilt-card";
import { Divider } from "@/components/ui/divider";
import { Icons } from "@/constants/icons";
import { commafy } from "@/utils/commafy";

import AnnouncementBanner from "./components/announcement-banner";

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
    <div className="flex h-[234px] w-[172px] items-center justify-center rounded-md border border-gray-secondary max-lg:hidden">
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
        "relative flex max-h-[234px] max-w-[172px] cursor-pointer items-center justify-center  rounded-md  group-hover:animate-pulse hover:[&_div_span]:scale-110 max-sm:max-w-[160px]",
      )}
    >
      <TiltCard>
        <Image
          src={url + game.img + "?v=2.5"}
          alt={game.name}
          width={172}
          height={234}
          className="h-[234px] w-[172px] rounded-md"
        />
      </TiltCard>
      <div className="pointer-events-none absolute bottom-5 flex flex-col items-center justify-end uppercase text-white">
        <span className="text-xl font-bold">{game.name}</span>
        <span className="text-[10px]">{game.tag}</span>
      </div>
    </Link>
  );
};

const CreatorLeaderboard = () => {
  const tableData = [
    {
      position: 1,
      creator: "Alice",
      totalPoints: 150,
      prize: 1000,
      avatar: "",
    },
    {
      position: 2,
      creator: "Bob",
      totalPoints: 120,
      prize: 403,
      avatar: "",
    },
    {
      position: 3,
      creator: "Charlie",
      totalPoints: 100,
      prize: 503,
      avatar: "",
    },
    // Add more data as needed
  ];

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
    <div className="mt-16 flex w-full flex-col gap-4">
      <div className="flex w-full items-center justify-between gap-4 max-md:flex-wrap">
        <div className="flex gap-2">
          <span className="text-lg font-medium text-white">
            Creator Leaderboard
          </span>
          <span className="flex items-center gap-1 rounded-md bg-gray-secondary px-2 text-xs font-medium uppercase text-gold-main">
            <div className="before:contents[''] relative flex size-2 items-center justify-center rounded-full bg-gold-main/50 before:absolute before:size-1 before:rounded-full before:bg-gold-main"></div>{" "}
            Live
          </span>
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
              {commafy(2442)}
            </span>
          </div>
          <div className="flex items-center gap-2 rounded-md bg-gray-secondary px-4 py-2 text-sm font-semibold text-white shadow-lb-entries">
            <span className="text-gold-main">DAILY</span>
            <span>0:34</span>
          </div>
        </div>
      </div>
      <div className="w-full rounded-md bg-sidebar px-4">
        <div className="w-full min-w-full border-spacing-8">
          <div className="flex justify-between px-6 py-3 text-xs font-medium uppercase tracking-wider text-gray-500 ">
            <div className="w-1/4">Rank</div>
            <div className="w-1/4">Creator</div>
            <div className="w-1/4">Total Points</div>
            <div className="w-1/4 text-right max-md:hidden">Prize</div>
          </div>

          {tableData.map((item, index) => (
            <div
              key={index}
              className="mb-4 flex w-full items-center justify-between gap-6 overflow-hidden rounded-md bg-gray-secondary p-4 font-medium text-white shadow-lb-entries"
            >
              <div className="w-1/4">
                <div className="text-foreground">
                  {numSuffix(item.position)}
                </div>
              </div>
              <div className="w-1/4">
                <DisplayUser
                  user={{
                    displayName: item.creator,
                    avatar: item.avatar,
                    currentLevel: {
                      Level: 5,
                      Tier: "Gladiator",
                    },
                  }}
                />
              </div>
              <div className="flex w-1/4 items-center gap-2">
                <Icons.Coin />
                <div>{commafy(item.totalPoints)}</div>
              </div>
              <div className="w-1/4 text-right max-md:hidden">
                <div className="flex items-center justify-end gap-2 text-sm">
                  <Icons.Coin />
                  {commafy(item.prize)}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

const Landing = () => {
  return (
    <div className="main-padding w-full">
      <div className="flex w-full justify-between gap-8 max-[920px]:flex-col max-[920px]:items-center">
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
      <div className="mt-8 flex flex-col gap-4">
        <div className="flex items-center gap-1 text-lg font-medium text-white">
          <span>House Games</span>
          <Icons.CsgoldVector className="size-6 text-gold-main" />
        </div>
        <div className="flex justify-between gap-6 overflow-x-auto">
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
