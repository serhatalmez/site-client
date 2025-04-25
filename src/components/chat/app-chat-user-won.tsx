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
import { settings } from "@/utils/settings";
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
    <div className="my-1 flex w-full flex-col items-center rounded-md py-2">
      <div className="flex h-10 w-full justify-between border border-secondary-b bg-secondary-500 px-4 py-2 shadow-neutral">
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
        <div className="flex items-center gap-2">
          {gameMode && (
            <>
              <gameMode.icon className="text-foreground" />
              <span className="text-sm font-medium text-foreground">
                {gameMode.displayName}
              </span>
            </>
          )}
        </div>
      </div>
      <div className="flex flex-wrap gap-x-1 break-words border border-secondary-b bg-gray-main p-4 text-sm text-foreground shadow-neutral">
        {users?.map((user, index) => (
          <span
            key={index}
            className="flex w-fit items-center gap-1 text-white"
            onClick={() =>
              otherProfile.openModal({
                userId: user.id,
              })
            }
          >
            {user.displayName}
            <Image
              src={`https://cdn.csgold.bet/assets/v2/ICONS/${user.currentLevel.Tier.toLowerCase()}.webp`}
              alt=""
              width={14}
              height={16}
            />
            {index < (users.length ?? 0) - 1 && (
              <span className="text-foreground"> & </span>
            )}
          </span>
        ))}
        <span>won</span>
        <span className="flex w-fit items-center gap-0.5 break-words text-white">
          <Coin />
          {commafy(prize)}
        </span>
        <GameNameToType gameName={game || "Unknown Game"} />
      </div>
    </div>
  );
};

export { ChatUserWon };
