import { Trans } from "@lingui/react/macro";
import Image from "next/image";

import type { GameType } from "@/features/chat/types";
import { EModalType } from "@/features/modal/types";
import type { IMinUser } from "@/features/user/types";
import { useModal } from "@/hooks/useModal";
import BattlesIcon from "@/icons/battles.svg";
import CasesIcon from "@/icons/cases.svg";
import Coin from "@/icons/coin.svg";
import PlinkoIcon from "@/icons/plinko.svg";
import RouletteIcon from "@/icons/spin.svg";
import { commafy } from "@/utils/commafy";

import { LevelArea } from "../level-area";
const chatGameMessages = {
  ROULETTE: {
    displayName: <Trans id="chat.game.roulette">Roulette</Trans>,
    icon: RouletteIcon,
    routes: ["/", "/roulette"],
  },
  PLINKO: {
    displayName: <Trans id="chat.game.plinko">Plinko</Trans>,
    icon: PlinkoIcon,
    routes: ["/plinko"],
  },
  CASE_BATTLES: {
    displayName: <Trans id="chat.game.casebattles">Case Battles</Trans>,
    icon: BattlesIcon,
    routes: ["/battles"],
  },
  CASES: {
    displayName: <Trans id="chat.game.cases">Cases</Trans>,
    icon: CasesIcon,
    routes: ["/cases"],
  },
  UPGRADER: {
    displayName: <Trans id="chat.game.upgrader">Upgrader</Trans>,
    icon: CasesIcon,
    routes: ["/upgrader"],
  },
};

interface IChatUserWon {
  users: IMinUser[] | undefined;
  game: GameType;
  prize: number;
}

const ChatUserWon = ({ game, users, prize }: IChatUserWon) => {
  const otherProfile = useModal(EModalType.OTHER_PROFILE);
  const gameMode = chatGameMessages[game as keyof typeof chatGameMessages];

  if (!gameMode) return null;
  return (
    <div className="relative flex w-full flex-col gap-4 rounded-lg border-l-2 border-green-5 bg-gradient-to-r from-dark-1 to-[#114730] p-3">
      {/* <div className="absolute left-0 top-0 size-full overflow-hidden">
        <Image
          src="https://cdn.csgold.bet/assets/v2/chat/polkadot.png"
          alt=""
          fill
          className="object-cover opacity-30 bg-blend-color-dodge"
        />
      </div> */}
      <div className="z-10 flex flex-col gap-2 text-xs font-semibold text-light-1">
        <div className="flex items-center gap-1">
          {users?.map((user, index) => (
            <div
              key={index}
              className="flex w-fit items-center justify-center gap-2 text-light-1"
              onClick={() =>
                otherProfile.openModal({
                  userId: user.id,
                })
              }
            >
              <LevelArea
                level={user.currentLevel.Level}
                rank={user.currentLevel.Tier}
                role={user.role}
                size={"md"}
              />
              {user.username}

              {index < (users.length ?? 0) - 1 && (
                <span className="text-light-2"> & </span>
              )}
            </div>
          ))}
        </div>
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-1 text-sm text-white">
            <Coin className="size-[12px]" />
            <span>{commafy(prize)}</span>
          </div>
          <div className="z-10 flex items-center gap-1.5 text-light-3">
            {gameMode && (
              <>
                <gameMode.icon className="size-3" />
                <span className="text-xs font-semibold">
                  {gameMode.displayName}
                </span>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export { ChatUserWon };

export default ChatUserWon;
