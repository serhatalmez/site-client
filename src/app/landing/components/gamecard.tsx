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
        `relative aspect-[3/4] w-[120px] md:w-[180px] rounded-lg transition-transform border border-transparent duration-200 ease-in-out`,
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
              className="absolute !w-16 top-1.5 left-0 z-0 -translate-y-1/2"
            />
          )}
        </>
      )}
      <div className="absolute bottom-2 md:bottom-4 left-0 w-full text-center z-50 uppercase text-lg lg:text-2xl font-bold text-light-1">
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
