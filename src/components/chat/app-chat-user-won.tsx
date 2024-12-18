import Image from "next/image";

import { games } from "@/constants/games";
import { Icons } from "@/constants/icons";
import { EModalType } from "@/contexts/ModalContext";
import type { GameType } from "@/features/chat/types";
import type { IMinUser } from "@/features/user/types";
import { useModal } from "@/hooks/useModal";

const gameNameParse = {
  Roulette: ["while", "spinning the", "%GAME%"],
  Plinko: ["while", "dropping", "%GAME%", "balls"],
  CASE_BATTLES: ["during", "%GAME%"],
  Cases: ["during", "opening", "%GAME%"],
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
    <div className="my-1 flex w-full flex-col items-center rounded-md border border-gold-main bg-dark-0a bg-gold-stripe-rain">
      <div className="flex flex-wrap gap-x-1 break-words p-4 font-medium text-white/50">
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
            <Image
              src={`/assets/v2/ICONS/${user.currentLevel.Tier.toLowerCase()}.webp`}
              alt=""
              width={14}
              height={16}
            />
            {user.displayName}
          </span>
        ))}
        <span>won</span>
        <span className="flex w-fit items-center gap-0.5 break-words text-white">
          <Icons.Coin />
          {prize}
        </span>
        <GameNameToType gameName={gameMode?.name || "Unknown Game"} />
      </div>
    </div>
  );
};

export { ChatUserWon };
