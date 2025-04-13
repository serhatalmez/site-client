import { AnimatePresence, motion } from "framer-motion";
import { Bungee } from "next/font/google";
import Image from "next/image";
import { useRouter } from "next/navigation";
import React, { useEffect, useState } from "react";
import { twMerge } from "tailwind-merge";

import { Loader } from "@/components/loader";
import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import type { EBattleMode } from "@/features/battles/constants";
import { useBattlesStore } from "@/features/battles/store";
import type {
  IBattleUser,
  ICaseBattle,
  ICaseBattleWinners,
} from "@/features/battles/types";
import { cn } from "@/lib/utils";
import { commafy } from "@/utils/commafy";

import { GameTie } from "./game-tie";

interface GameOverlayProps {
  battle: ICaseBattle;
}

interface OverlayContainerProps {
  children: React.ReactNode;
  className?: string;
}

interface WinnersProps {
  users: IBattleUser[];
  winners: ICaseBattleWinners;
}

const bungee = Bungee({
  weight: ["400"], // Available weights for Bungee
  subsets: ["latin"],
  display: "swap",
  variable: "--font-bungee", // Optional: for use with CSS variables
});

const OverlayContainer: React.FC<OverlayContainerProps> = ({
  children,
  className,
}) => (
  <motion.div
    className={twMerge(
      "absolute z-40 flex size-full items-center justify-center bg-dark-secondary/60 backdrop-blur-sm",
      className,
    )}
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    transition={{ duration: 0.5, ease: "easeInOut" }}
  >
    <div className="flex flex-col items-center justify-center gap-3 size-full text-foreground">
      {children}
    </div>
  </motion.div>
);

const Winners: React.FC<WinnersProps> = ({ users, winners }) => {
  const winnerUsers = users.filter((user) =>
    winners.winningTeamUsers.includes(user.id),
  );

  return (
    <div className="flex items-center gap-2 text-sm font-bold text-white">
      {winnerUsers.map((user, index) => (
        <div
          key={index + user.id + "winners"}
          className="flex items-center gap-2 text-lg"
        >
          <Image
            src={
              user.avatar ||
              `https://cdn.csgold.bet/assets/v2/battle/bot-profile.svg`
            }
            alt="user avatar"
            width={18}
            height={18}
            className="rounded"
          />
          {user?.displayName}
          {index === winnerUsers.length - 1 ? "" : " &"}
        </div>
      ))}
    </div>
  );
};
interface CountDownProps {
  eosBlockId: number;
  publicSeed: string | null;
}

const CountDown: React.FC<CountDownProps> = ({ eosBlockId, publicSeed }) => {
  const [count, setCount] = useState(2);

  useEffect(() => {
    if (count > 0 && publicSeed) {
      const timer = setTimeout(() => {
        setCount(count - 1);
      }, 1000);

      return () => clearTimeout(timer);
    }
  }, [count, publicSeed]);

  return (
    <div
      className={cn("flex items-center justify-center w-full h-full relative")}
    >
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
        key={count + "countdown-small"}
        className={cn(
          "z-10 text-[56px] font-bold text-yellow-2 text-countdown-small-shadow",
          bungee.className,
        )}
      >
        {count + 1}
      </motion.div>
      <motion.div
        className={cn(
          "mask-me-down absolute rotate-12 text-[268px] font-bold text-yellow-2 opacity-20 text-countdown-big-shadow",
          bungee.className,
        )}
        initial={{ opacity: 0, y: 50, rotate: 6, scale: 0.8 }}
        animate={{ opacity: 0.2, y: 0, scale: 1 }}
        exit={{ opacity: 0, y: -50 }}
        transition={{ duration: 0.5, ease: "easeInOut" }}
        key={count + "countdown"}
      >
        {count + 1}
      </motion.div>
      <div className="absolute bottom-16 flex flex-col items-center gap-2.5 text-xs">
        <span className="font-medium">
          {!publicSeed && "Waiting for "} EOS Block
        </span>
        <span className="font-bold text-white">#{eosBlockId}</span>
      </div>
    </div>
  );
};

export const GameOverlay: React.FC<GameOverlayProps> = ({ battle }) => {
  const router = useRouter();

  const createSameBattle = () => {
    if (!battle) return;

    useBattlesStore.setState({
      selectedCases: battle.cases || [],
      selectedVersus: battle.playerMode,
      selectedMode: battle.mode as EBattleMode,
      isGoldenSpin: battle.isGoldenSpin,
      isFastSpin: battle.isFastSpin,
    });

    router.push(`/battles/create`);
  };

  return (
    <AnimatePresence>
      {/* Awaiting eos block */}
      {/* {battle.eosBlockId !== null && !battle.publicSeed && (
        <OverlayContainer>
          <div className="h-32">
            <Loader />
          </div>
          <span className="mt-4">Awaiting EOS block</span>
          <span className="font-bold text-gold-main">{battle.eosBlockId}</span>
        </OverlayContainer>
      )} */}

      {/* Waiting for round */}
      {battle.state === "PLAYING" &&
        battle.eosBlockId &&
        battle.publicSeed &&
        battle.activeRound &&
        !battle.spin && (
          <OverlayContainer>
            <Loader />
            <span className="mt-4 font-bold text-white">
              Waiting next round
            </span>
          </OverlayContainer>
        )}
      {battle.state === "PLAYING" &&
        battle.eosBlockId &&
        !battle.spin &&
        !battle.activeRound && (
          <OverlayContainer>
            <CountDown
              eosBlockId={battle.eosBlockId}
              publicSeed={battle.publicSeed}
            />
          </OverlayContainer>
        )}
      {/* Ended */}
      {battle?.state === "FINISHED" && (
        <OverlayContainer className="gap-3 size-full">
          <span className="text-xs font-semibold text-yellow-2">WINNERS</span>
          <div className="flex items-center gap-2 text-sm font-bold text-white">
            <Winners users={battle.users} winners={battle.winners} />
          </div>
          <span className="flex items-center gap-2 text-5xl font-bold text-green-1">
            <Icons.Coin className="size-10" />
            {commafy(battle.winners.amountPerPlayer)}
          </span>
          <Button onClick={createSameBattle}>
            <Icons.Cases />
            Recreate Battle
          </Button>
          <div className="absolute rounded-full opacity-25 -z-10 size-56 bg-green-1 blur-3xl"></div>
        </OverlayContainer>
      )}
      {/* Battle tie */}
      {
        // battle.isTie && (
        battle?.state === "FINISHED" && battle.isTie && (
          <OverlayContainer className="size-full" key={battle.id + "game-tie"}>
            <GameTie
              users={battle.users}
              winners={battle.winners.winningTeamUsers}
              seed={battle.serverSeed + battle.eosBlockId}
              mode={battle.playerMode}
            />
          </OverlayContainer>
        )
        // )
      }
    </AnimatePresence>
  );

  return null;
};
