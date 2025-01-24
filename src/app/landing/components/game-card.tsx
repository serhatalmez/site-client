import Image from "next/image";
import Link from "next/link";
import { twMerge } from "tailwind-merge";

import TiltCard from "@/components/tilt-card";

interface GameCardProps {
  game: IGame;
}

interface IGame {
  name: string;
  img: string;
  link: string;
  tag: string;
  color: string;
}

const url = "https://cdn.csgold.bet/assets/v2/landing/";

const GameCard = ({ game }: GameCardProps) => {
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
      <div className="pointer-events-none absolute bottom-5 flex flex-col items-center justify-end uppercase text-white">
        <span className="font-bebas-neue text-2xl font-medium">
          {game.name}
        </span>
        <span className="text-[10px]">{game.tag}</span>
      </div>
    </Link>
  );
};

export default GameCard;
