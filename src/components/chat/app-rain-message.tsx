import Image from "next/image";

import { Icons } from "@/constants/icons";
import { commafy } from "@/utils/commafy";
import { settings } from "@/utils/settings";
interface IChatRainProps {
  participants: number;
  prize: number;
}

const ChatRainMessage = ({ participants, prize }: IChatRainProps) => {
  return (
    <div className="my-1 flex w-full flex-col items-center rounded-md py-2">
      <div className="flex h-10 w-full justify-center border border-secondary-b bg-secondary-500 px-4 py-2 shadow-neutral">
        <div className="flex">
          <Image
            src={
              settings.eventMode !== "xmas"
                ? "https://cdn.csgold.bet/assets/v2/logo.svg"
                : "https://cdn.csgold.bet/assets/v2/xmas/xmas-logo-v2.svg"
            }
            alt="CSGOLD.bet"
            width={78}
            height={22}
            className="size-full"
            priority
          />
        </div>
      </div>
      <div className="flex flex-wrap gap-x-1 break-words border border-secondary-b bg-gray-main p-4 text-sm text-white/50 shadow-neutral">
        <span>Rain completed!</span>
        <span className="font-medium text-white">{participants}</span>
        <span className="font-medium text-white">users</span>
        <span>joined</span>
        <span>and</span>
        <span>received</span>
        <span className="flex w-fit items-center gap-0.5 font-medium text-gold-main">
          <Icons.Coin />
          {commafy(prize)}
        </span>
      </div>
    </div>
  );
};

export { ChatRainMessage };
