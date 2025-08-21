import { Trans } from "@lingui/react/macro";
import Image from "next/image";

import { EModalType } from "@/features/modal/types";
import type { IMinUser } from "@/features/user/types";
import { useModal } from "@/hooks/useModal";
import Coin from "@/icons/coin.svg";
import { commafy } from "@/utils/commafy";

import { LevelArea } from "../level-area";

interface IChatRainTipProps {
  user: IMinUser;
  prize: number;
}

const ChatRainTipMessage = ({ user, prize }: IChatRainTipProps) => {
  const otherProfile = useModal(EModalType.OTHER_PROFILE);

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
        <span className="text-xs font-semibold text-light-1">
          {" "}
          <Trans id="chat.message.rain.tip.1">Rain</Trans>
        </span>
      </div>
      <div className="z-10 flex flex-wrap items-center gap-x-1 break-words text-xs font-semibold text-light-2">
        <div
          className="flex w-fit items-center justify-center gap-1 text-light-2"
          onClick={() =>
            otherProfile.openModal({
              userId: user.id,
            })
          }
        >
          <Image
            className="rounded"
            src={user.avatar}
            alt={user.username}
            width={14}
            height={14}
          />
          {user.username}
          <LevelArea
            level={user.currentLevel.Level}
            rank={user.currentLevel.Tier}
            role={user.role}
            size="sm"
            useRank
          />
        </div>
        <span>
          <Trans id="chat.message.rain.tip.2">tipped</Trans>
        </span>
        <div className="flex items-center gap-1 break-words text-white">
          <Coin />
          <span>{commafy(prize)}</span>
        </div>
      </div>
    </div>
  );
};

export { ChatRainTipMessage };
