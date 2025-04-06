import Image from "next/image";
import Link from "next/link";
import React from "react";
import { twMerge } from "tailwind-merge";
interface GameCardProps {
  game: IGame;
}

interface IGame {
  name: string;
  img: string;
  link: string;
  tag: string;
  color: string;
  // svg
  icon: React.FC<React.SVGProps<SVGSVGElement>>;
}

const url = "https://cdn.csgold.bet/assets/v2/landing/";

const GameCardAlternative = ({ game }: GameCardProps) => {
  return (
    <Link
      href={game.link}
      className={twMerge(
        "relative flex flex-col size-full bg-gray-secondary rounded overflow-hidden cursor-pointer border border-[#202430] items-center justify-center",
      )}
    >
      <div className="relative h-40 w-full md:h-48">
        <Image src={`${url}${game.img}`} alt={game.name} fill unoptimized />
      </div>
      <div className="flex h-[72px] w-full items-center justify-between bg-gray-secondary p-6">
        <div className="flex items-center gap-3">
          <game.icon
            className="size-6"
            style={{
              color: game.color,
            }}
          />
          <span className="text-lg font-bold text-white">{game.name}</span>
        </div>
      </div>
    </Link>
  );
};

export default GameCardAlternative;
