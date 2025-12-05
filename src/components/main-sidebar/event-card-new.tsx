import Image from "next/image";

import Coin from "@/icons/coin.svg";
import { commafyNoDecimal } from "@/utils/commafy";

import { Button } from "../ui/button";
interface EventCardNewProps {
  prizePool: number;
  route: string;
  icon: string;
  background: string;
  enterButtonVariant?: "default" | "green" | "secondary" | "red";
  iconScale?: number;
  valueIcon?: React.ElementType;
}

const EventCardNew = (eventData: EventCardNewProps) => {
  const {
    prizePool,
    route,
    icon,
    background,
    valueIcon: ValueIcon = Coin,
    enterButtonVariant = "green",
    iconScale = 1,
  } = eventData;

  return (
    <div
      className="flex h-24 max-h-24 w-full items-center justify-between gap-2 rounded-lg border border-dark-1 p-2"
      style={{
        background: `url('${background}')`,
      }}
    >
      <div className="flex items-center justify-center px-2">
        <Image
          src={icon}
          alt="Event Logo"
          width={100}
          height={100}
          className="object-contain"
          style={{ transform: `scale(${iconScale})` }}
        />
      </div>
      <div className="flex h-full flex-col items-center justify-center gap-2">
        <Button
          variant="secondary"
          size="sm"
          className="h-8 gap-1 rounded font-bold text-white"
        >
          <ValueIcon className="size-[14px]" />
          {commafyNoDecimal(prizePool)}
        </Button>
        <Button
          variant={enterButtonVariant}
          size="sm"
          className="h-8 w-full gap-1 rounded font-bold"
        >
          Enter
        </Button>
      </div>
    </div>
  );
};

export default EventCardNew;
