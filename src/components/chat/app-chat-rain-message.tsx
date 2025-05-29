import Image from "next/image";

import Coin from "@/icons/coin.svg";
import { commafy } from "@/utils/commafy";
interface IChatRainProps {
  participants: number;
  prize: number;
}

const ChatRainMessage = ({ participants, prize }: IChatRainProps) => {
  return (
    <div className="relative flex w-full flex-col gap-4 rounded border border-light-5 bg-gradient-to-r from-dark-1 to-[#292F40] p-4">
      <div className="absolute left-0 top-0 size-full overflow-hidden">
        <Image
          src="https://cdn.csgold.bet/assets/v2/chat/polkadot.png"
          alt=""
          fill
          className="object-cover opacity-30 bg-blend-color-dodge"
        />
      </div>
      <div className="z-10 flex items-center gap-1">
        <Coin className="size-3.5 text-yellow-2" />
        <span className="text-xs font-semibold text-light-1">Rain</span>
      </div>
      <p className="z-10 flex flex-wrap items-center gap-x-1 break-words text-xs font-semibold text-light-2">
        <span>Rain completed!</span>
        <span className="text-white">{participants} users</span>
        <span>joined and recived</span>
        <span className="flex items-center gap-1 break-words text-white">
          <Coin />
          <span>{commafy(prize)}</span>
        </span>
      </p>
    </div>
  );
};

export { ChatRainMessage };
