import Image from "next/image";
import { useRouter } from "next/navigation";

import Coin from "@/icons/coin.svg";
import { cn } from "@/lib/utils";
import { commafyNoDecimal } from "@/utils/commafy";

import { Button } from "../ui/button";
interface EventCardNewProps {
  prizePool?: number;
  route: string;
  icon: string;
  background: string;
  size?: "icon" | "default";
  enterButtonVariant?: "default" | "green" | "secondary" | "red";
  iconScale?: number;
  valueIcon?: React.ElementType;
}

const EventCardNew = (eventData: EventCardNewProps) => {
  const router = useRouter();
  const {
    prizePool,
    route,
    icon,
    background,
    size = "default",
    valueIcon: ValueIcon = Coin,
    enterButtonVariant = "green",
    iconScale = 1,
  } = eventData;

  const handleClick = () => {
    router.push(route);
  };

  return (
    <div
      className={cn(
        "flex h-24 max-h-24 w-full items-center justify-between gap-2 rounded-lg border border-dark-1 p-2",
        size === "icon" &&
          "h-10 p-1 justify-center bg-[linear-gradient(180deg,#15171F_0%,#B03535_100%)]! cursor-pointer",
      )}
      onClick={handleClick}
      style={{
        background: `url('${background}')`,
      }}
    >
      <div
        className={cn(
          "relative flex items-center justify-center",
          size === "default" && "px-2",
        )}
      >
        <Image
          src={icon}
          alt="Event Logo"
          width={size === "icon" ? 40 : 100}
          height={size === "icon" ? 40 : 100}
          // fill={size === "icon"}
          className="object-contain"
          style={{ transform: `scale(${iconScale})` }}
        />
      </div>
      {size === "default" && (
        <div className="flex h-full flex-col items-center justify-center gap-2">
          {prizePool !== undefined && (
            <Button
              variant="secondary"
              size="sm"
              className="h-8 gap-1 rounded-sm font-bold text-white"
            >
              <ValueIcon className="size-[14px]" />
              {commafyNoDecimal(prizePool)}
            </Button>
          )}
          <Button
            variant={enterButtonVariant}
            size="sm"
            className="h-8 w-full gap-1 rounded-sm font-bold"
          >
            Enter
          </Button>
        </div>
      )}
    </div>
  );
};

export default EventCardNew;
