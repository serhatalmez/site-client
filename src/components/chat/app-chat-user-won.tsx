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
    displayName: "Roulette",
    icon: RouletteIcon,
    routes: ["/", "/roulette"],
    message: ["while", "spinning the", "%GAME%"],
  },
  PLINKO: {
    displayName: "Plinko",
    icon: PlinkoIcon,
    routes: ["/plinko"],
    message: ["while", "dropping", "%GAME%", "balls"],
  },
  CASE_BATTLES: {
    displayName: "Case Battles",
    icon: BattlesIcon,
    routes: ["/battles"],
    message: ["during", "%GAME%"],
  },
  CASES: {
    displayName: "Cases",
    icon: CasesIcon,
    routes: ["/cases"],
    message: ["during", "opening", "%GAME%"],
  },
};

const GameNameToType = ({ gameName }: { gameName: string }) => {
  const gameMode = chatGameMessages[gameName as keyof typeof chatGameMessages];
  if (!gameMode) return gameName;

  const parsed = gameMode.message.map((part) =>
    part === "%GAME%" ? gameMode.displayName : part,
  );

  return (
    <>
      {parsed.map((part, i) =>
        part === gameMode.displayName ? (
          <div key={i} className="break-words text-white">
            {part}!
          </div>
        ) : (
          <span key={i} className="break-words text-white/50">
            {part}
          </span>
        ),
      )}
    </>
  );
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
        {gameMode && (
          <>
            <gameMode.icon className="size-3.5 text-yellow-2" />
            <span className="text-xs font-semibold text-light-1">
              {gameMode.displayName}
            </span>
          </>
        )}
      </div>
      <div className="z-10 -mt-2 flex flex-wrap items-center gap-2 gap-x-1 break-words text-xs font-semibold text-light-2">
        {users?.map((user, index) => (
          <div
            key={index}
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
              alt={user?.username ?? "User Avatar"}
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

            {index < (users.length ?? 0) - 1 && (
              <span className="text-light-2"> & </span>
            )}
          </div>
        ))}
        <span>won</span>
        <div className="flex items-center gap-1 break-words text-white">
          <Coin />
          <span>{commafy(prize)}</span>
        </div>
      </div>
    </div>
  );
};

export { ChatUserWon };
