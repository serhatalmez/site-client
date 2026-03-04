import { Trans } from "@lingui/react/macro";
import Image from "next/image";

import { EModalType } from "@/features/modal/types";
import type { MinUser } from "@/features/user/types";
import { useModal } from "@/hooks/useModal";
import Coin from "@/icons/coin.svg";
import { commafy } from "@/utils/commafy";

import { LevelArea } from "../level-area";

interface IChatRainTipProps {
  user: MinUser;
  prize: number;
}

const ChatRainTipMessage = ({ user, prize }: IChatRainTipProps) => {
  const otherProfile = useModal(EModalType.OTHER_PROFILE);

  return (
    <div className="relative flex w-full flex-col gap-4 rounded-lg bg-dark-1 p-3">
      <div className="z-10 flex items-center gap-1">
        <Coin className="size-3.5 text-primary" />
        <span className="text-xs font-semibold text-light-1">
          <Trans id="chat.message.rain.tip.1">Rain</Trans>
        </span>
      </div>
      <div className="z-10 flex flex-wrap items-center gap-x-1 wrap-break-word text-xs font-semibold text-light-1">
        <div
          className="flex w-fit items-center justify-center gap-2 text-light-1"
          onClick={() =>
            otherProfile.openModal({
              userId: user.id,
            })
          }
        >
          <LevelArea
            level={user.currentLevel.level}
            rank={user.currentLevel.tier}
            role={user.role}
            size={"md"}
          />
          {user.username}
        </div>
        <span>
          <Trans id="chat.message.rain.tip.2">tipped</Trans>
        </span>
        <div className="flex items-center gap-1 wrap-break-word text-white">
          <Coin />
          <span>{commafy(prize)}</span>
        </div>
      </div>
    </div>
  );
};

export { ChatRainTipMessage };
