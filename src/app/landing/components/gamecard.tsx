import Image from "next/image";
import { useRouter } from "next/navigation";
import React from "react";

import { Imgproxy } from "@/components/imgproxy";

interface GameCardProps {
  path: string;
  imagePath: string;
  isComingSoon?: boolean;
}

const GameCard: React.FC<GameCardProps> = ({
  path,
  imagePath,
  isComingSoon = false,
}) => {
  const router = useRouter();

  const handleClick = () => {
    if (!isComingSoon) {
      router.push(path);
    }
  };

  return (
    <div
      className={`relative h-[255px] w-[170px] flex-none overflow-hidden rounded-lg transition-transform duration-200 ease-in-out ${
        isComingSoon
          ? "cursor-default"
          : "cursor-pointer hover:translate-y-[-5px]"
      }`}
      onClick={handleClick}
    >
      <Imgproxy
        src={imagePath}
        alt="Game mode"
        fill
        className={`rounded-lg object-cover ${isComingSoon ? "blur-sm" : ""}`}
      />
      {isComingSoon && (
        <div className="absolute inset-0 flex items-center justify-center rounded-lg ">
          <Image
            src="/assets/house_games/coming-soon.webp"
            alt="Coming Soon"
            fill
            className="rounded-lg object-cover opacity-70"
            priority
          />
        </div>
      )}
    </div>
  );
};

export default GameCard;
