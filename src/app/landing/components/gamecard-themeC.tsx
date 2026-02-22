import Image from "next/image";
import { useRouter } from "next/navigation";
import React from "react";

import { Imgproxy } from "@/components/imgproxy";
import { ConfigurableSnow } from "@/components/snow-assets";
import { cn } from "@/lib/utils";
import { settings } from "@/utils/settings";

interface GameCardProps {
  path: string;
  imagePath: string;
  isComingSoon?: boolean;
}

const GameCardThemeC: React.FC<GameCardProps> = ({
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
      className={cn(
        `relative h-[214px] w-full rounded-lg transition-transform duration-200 ease-in-out max-md:min-w-[146px] max-md:max-w-[146px] max-md:h-[190px]`,
        settings.eventMode !== "xmas" && "overflow-hidden",
        isComingSoon
          ? "cursor-default"
          : "cursor-pointer hover:translate-y-[-5px]",
      )}
      onClick={handleClick}
    >
      {settings.eventMode === "xmas" && (
        <>
          {path === "/battles" && (
            <ConfigurableSnow
              variant="4"
              size="small"
              className="absolute !w-16 top-1.5 left-0 z-0 -translate-y-1/2"
            />
          )}
        </>
      )}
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

export default GameCardThemeC;
