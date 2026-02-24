import { useRouter } from "next/navigation";
import React, { useState } from "react";

import { Imgproxy } from "@/components/imgproxy";
import { ConfigurableSnow } from "@/components/snow-assets";
import { cn } from "@/lib/utils";
import { settings } from "@/utils/settings";
import Image from "next/image";

interface GameCardProps {
  path: string;
  imagePath: string;
  title: string;
}

const GameCard: React.FC<GameCardProps> = ({ path, imagePath, title }) => {
  const router = useRouter();
  const [isDragging, setIsDragging] = useState(false);

  const handleClick = () => {
    if (!isDragging) {
      router.push(path);
    }
  };

  return (
    <div
      className={cn(
        `relative aspect-[3/4] w-[120px] md:w-[9rem] rounded-lg transition-transform border border-transparent duration-200 ease-in-out`,
        settings.eventMode !== "xmas" && "overflow-hidden",
        "cursor-pointer hover:translate-y-[-5px] hover:border-white/10",
      )}
      onClick={handleClick}
      onDragStart={() => setIsDragging(true)}
      onDragEnd={() => setIsDragging(false)}
    >
      {settings.eventMode === "xmas" && (
        <>
          {path === "/battles" && (
            <ConfigurableSnow
              variant="4"
              size="small"
              className="absolute left-0 top-1.5 z-0 !w-16 -translate-y-1/2"
            />
          )}
        </>
      )}
      <div className="absolute bottom-2 left-0 z-50 w-full text-center text-lg font-bold uppercase text-light-1 md:bottom-4 lg:text-2xl">
        {title}
      </div>
      <Image
        src={imagePath}
        alt="Game mode"
        fill
        className={`rounded-lg object-cover`}
      />
    </div>
  );
};

export default GameCard;
