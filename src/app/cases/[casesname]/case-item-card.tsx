import Image from "next/image";
import { twMerge } from "tailwind-merge";

import { BackgroundVectors } from "@/app/battles/[id]/components/spin-item";
import { Icons } from "@/constants/icons";
import { commafy } from "@/utils/commafy";

interface CaseItemCardProps {
  name: string;
  odds: number;
  color: string;
  imageUrl: string;
  price: number;
  ticketStart: number;
  ticketEnd: number;
  opened: boolean;
  openCard: () => void;
}

const CaseItemCard = ({
  name,
  odds,
  color,
  imageUrl,
  price,
  ticketStart,
  ticketEnd,
  opened,
  openCard,
}: CaseItemCardProps) => {
  return (
    <>
      <div
        className="relative h-56 w-full cursor-pointer overflow-hidden rounded-md bg-dark-secondary"
        onClick={openCard}
        style={{
          border: `1px solid ${color}50`,
          borderBottomWidth: "4px",
          borderBottomColor: color,
        }}
      >
        <div
          className={twMerge(
            "absolute size-full rounded-md bg-gray-main/50 px-3 py-6 z-40 text-xs font-medium",
            !opened && "hidden",
          )}
        >
          <div className="flex size-full flex-col gap-2">
            <div className="flex flex-col">
              <span className="text-white">Price</span>
              <div className="flex items-center gap-0.5">
                <Icons.Coin className="size-3" />
                <span className="text-white">{price}</span>
              </div>
            </div>
            <div className="flex flex-col">
              <span className="text-white">Range</span>
              <span className="text-foreground">
                {ticketStart} - {ticketEnd}
              </span>
            </div>
            <div className="flex flex-col">
              <span className="text-white">Odds</span>
              <span className="text-foreground">{odds}%</span>
            </div>
            <div className="flex flex-col">
              <span className="text-white">Full Name</span>
              <span className="text-foreground">{name}</span>
            </div>
          </div>
        </div>
        <div
          className="absolute size-full rounded-md opacity-10"
          style={{
            background: `linear-gradient(to top left, ${color}, transparent)`,
          }}
        />
        {/* <div className="absolute left-1/2 top-0 h-1/5 w-full -translate-x-1/2 rounded-md bg-white opacity-5 blur-lg" /> */}
        <div
          className="absolute -left-7 -top-16 h-[53px] w-[180px] blur-xl"
          style={{
            background: `radial-gradient(50% 50% at 50% 50%, ${color} 0%, ${color}00 100%)`,
          }}
        />
        <div
          className={twMerge(
            "flex flex-col size-full justify-between items-center gap-1 p-1.5",
            opened && "opacity-30 blur-[2px]",
          )}
        >
          <div className="flex w-full items-center justify-between">
            <span className="rounded bg-gray-secondary px-1.5 py-0.5 text-[10px] font-medium text-foreground">
              {odds}%
            </span>
            <span>
              <Icons.CsgoldVector className="size-4 text-foreground" />
            </span>
          </div>
          <div className="relative size-20 md:size-28">
            <div className="absolute inset-0 z-10 flex items-center justify-center opacity-30">
              <BackgroundVectors color={color} />
            </div>
            <Image
              src={imageUrl}
              alt={name}
              fill
              className="z-20 object-contain"
            />
          </div>
          <div className="flex w-full flex-col items-center gap-1 pb-1">
            <span className="w-3/4 truncate text-xs font-medium text-white">
              {name}
            </span>
            <div className="flex items-center gap-1">
              <Icons.Coin className="size-4" />
              <span className="text-xs font-medium text-white">
                {commafy(price)}
              </span>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export default CaseItemCard;
