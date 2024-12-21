import Image from "next/image";

import { games } from "@/constants/games";
import { Icons } from "@/constants/icons";
import { EModalType } from "@/contexts/ModalContext";
import type { GameType } from "@/features/chat/types";
import type { IMinUser } from "@/features/user/types";
import { useModal } from "@/hooks/useModal";
import { commafy } from "@/utils/commafy";
import { settings } from "@/utils/settings";

const gameNameParse = {
  Roulette: ["while", "spinning the", "%GAME%"],
  Plinko: ["while", "dropping", "%GAME%", "balls"],
  CASE_BATTLES: ["during", "%GAME%"],
  Cases: ["during", "opening", "%GAME%"],
  Coinflip: ["while", "flipping", "%GAME%"],
};

const GameNameToType = ({ gameName }: { gameName: string }) => {
  const gameMode = games.find((g) => g.name === gameName);
  if (!gameMode) return gameName;
  const parsed = gameNameParse[gameName as keyof typeof gameNameParse].map(
    (part) =>
      part === "%GAME%"
        ? gameName === "CASE_BATTLES"
          ? "Case Battles"
          : gameMode.name
        : part,
  );

  return (
    <>
      {parsed.map((part, i) =>
        part === gameMode.name || part === "Case Battles" ? (
          <div key={i} className="break-words text-white">
            {part}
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
  const gameMode = games.find((g) => g.name.toUpperCase() === game);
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
                {gameMode.name === "CASE_BATTLES" ? "Battles" : gameMode.name}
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
          <Icons.Coin />
          {commafy(prize)}
        </span>
        <GameNameToType gameName={gameMode?.name || "Unknown Game"} />
      </div>
    </div>
  );
};

export { ChatUserWon };
