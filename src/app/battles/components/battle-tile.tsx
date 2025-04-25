"use client";

import Image from "next/image";
import Link from "next/link";
import { memo, useMemo } from "react";
import { twMerge } from "tailwind-merge";

import { Cases } from "@/app/battles/[id]/components/cases";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { useAppStore } from "@/features/app/store";
import {
  BattleModeColors,
  BattleModeIcons,
  EBattleMode,
  EBattlePlayerMode,
} from "@/features/battles/constants";
import type { IBattleUser, ICaseBattle } from "@/features/battles/types";
import BattleCursed from "@/icons/battle_cursed.svg";
import Bolt from "@/icons/bolt.svg";
import Clover from "@/icons/clover.svg";
import Coin from "@/icons/coin.svg";
import Logo from "@/icons/logo.svg";
import Loss from "@/icons/loss.svg";
import TierLocked from "@/icons/tier_locked.svg";
import Warning from "@/icons/warning.svg";
import WinB from "@/icons/win_b.svg";
import { cn } from "@/lib/utils";
import { commafy } from "@/utils/commafy";

interface BattleUserProps {
  user: IBattleUser;
  battle: ICaseBattle;
  index: number;
  totalUsers: number;
}

const BattleUser = memo(
  ({ user, battle, index, totalUsers }: BattleUserProps) => {
    const shouldShowVs = useMemo(() => {
      if (battle.mode === EBattleMode.GROUP) {
        return false;
      }
      if (battle.playerMode === EBattlePlayerMode.TWO_V_TWO) {
        return index === 1;
      }
      return index < totalUsers - 1;
    }, [battle.mode, battle.playerMode, index, totalUsers]);

    return (
      <>
        {!user.id.includes("empty") ? (
          <div className="size-10 shrink-0">
            <Image
              src={
                user.avatar ||
                `https://cdn.csgold.bet/assets/v2/battle/bot-profile.svg`
              }
              alt="Avatar"
              className="size-10 rounded-md border border-light-4"
              width={40}
              height={40}
              style={{ objectFit: "cover" }}
            />
          </div>
        ) : (
          <div className="flex size-10 shrink-0 items-center justify-center rounded-md border border-gray-secondary bg-dark-4">
            <span className="text-base font-semibold text-light-4">?</span>
          </div>
        )}

        {shouldShowVs && (
          <span className="text-xs font-semibold text-light-2">VS</span>
        )}
      </>
    );
  },
);

BattleUser.displayName = "BattleUser";

const BattleUsers = memo(
  ({
    battle,
    users,
    newSlots,
    isHistory,
  }: {
    battle: ICaseBattle;
    users: IBattleUser[];
    newSlots: number;
    isHistory?: boolean;
  }) => {
    const Icon = BattleModeIcons[battle.mode as keyof typeof BattleModeIcons];
    const colortext =
      BattleModeColors[battle.mode as keyof typeof BattleModeColors];
    const formatedUsers = useMemo(() => {
      return Array.from(
        { length: newSlots },
        (_, index) =>
          users.find((user) => user.seat === index) || {
            id: `empty-${index}`,
            seat: index,
          },
      ) as IBattleUser[];
    }, [users, newSlots]);

    if (!battle) return null;

    return (
      <div className="flex flex-col gap-4 md:gap-6">
        {/* Game mode and tags section */}
        <div className="flex items-center justify-between md:gap-4">
          <div className={cn("flex items-center gap-2", colortext)}>
            <Icon
              className={twMerge("size-4", isHistory && "text-[#5A6071]")}
            />
            <span
              className={twMerge(
                "text-sm font-bold capitalize text-white md:text-base",
                isHistory && "text-[#5A6071]",
              )}
            >
              {battle.mode === EBattleMode.JACKPOT
                ? battle.playerMode === EBattlePlayerMode.TWO_V_TWO
                  ? "Team"
                  : "Normal"
                : battle.mode.charAt(0).toUpperCase() +
                  battle.mode.slice(1).toLowerCase()}
            </span>
          </div>

          <div className="flex items-center gap-1 md:gap-2">
            {battle.isFastSpin && (
              <div className="flex items-center justify-center rounded-full bg-yellow-4 p-2">
                <Bolt className="fill-gold-main text-gold-main" />
              </div>
            )}
            {battle.isPrivate && (
              <div className="flex items-center justify-center rounded-full bg-red-4 p-2">
                <TierLocked className="size-3.5 text-red-1" />
              </div>
            )}
            {battle.isCrazy && (
              <div className="flex items-center justify-center rounded-full bg-purple-1/20 p-2">
                <BattleCursed className="size-3.5 text-purple-2" />
              </div>
            )}
            {battle.mode === EBattleMode.TERMINAL && (
              <div className="flex items-center justify-center rounded-full bg-yellow-4 p-2">
                <Warning className="size-3.5 text-gold-main" />
              </div>
            )}
            {battle.mode === EBattleMode.JACKPOT && (
              <div className="flex items-center justify-center rounded-full bg-green-4 p-2">
                <Clover className="size-3.5 text-green-1" />
              </div>
            )}
            {battle.isGoldenSpin && (
              <div className="flex items-center justify-center rounded-full bg-yellow-4 p-2">
                <Logo className="size-3.5 text-gold-main" />
              </div>
            )}
          </div>
        </div>

        {/* Players section */}
        <div className="flex items-center gap-3">
          {formatedUsers.map((user, index) => (
            <BattleUser
              key={`battle-${battle.id}-avatar-${index}`}
              user={user}
              battle={battle}
              index={index}
              totalUsers={formatedUsers.length}
            />
          ))}
        </div>
      </div>
    );
  },
);

BattleUsers.displayName = "BattleUsers";

const BattleInfo = memo(({ battle }: { battle: ICaseBattle }) => (
  <div className="flex w-full items-center justify-between md:justify-end md:gap-8">
    <div className="flex flex-col gap-1 md:items-center md:gap-2">
      <Label className="text-sm font-medium text-light-2">Battle Cost</Label>
      <div className="flex items-center gap-1.5 md:gap-2">
        <Coin className="size-4" />
        <span className="font-bold text-white">
          {battle.isFunded ? "Free" : commafy(battle.joinCost)}
        </span>
      </div>
    </div>

    <Link href={`/battles/${battle.id}`} className="w-24 md:w-auto">
      <Button
        className="w-full md:w-24"
        variant={
          battle.state === "FINISHED"
            ? "secondary"
            : battle.mode === "GROUP"
              ? "green"
              : battle.playerMode === "TWO_V_TWO"
                ? "red"
                : "default"
        }
      >
        {battle.state === "FINISHED"
          ? "View Battle"
          : battle.state === "PREPARING"
            ? "Join Battle"
            : "View Battle"}
      </Button>
    </Link>
  </div>
));

BattleInfo.displayName = "BattleInfo";

const BorderColorsForBattleMode = {
  NORMAL: "#FFC91A",
  GROUP: "#71E42A",
  TEAM: "#FF4D4D",
  CURSED: "#9C7BFF",
  TERMINAL: "#FF4D4D",
};

const GradientColorsForBattleMode = {
  NORMAL: ["#2B2822", "#191B22"],
  GROUP: ["#1E2E19", "#191B22"],
  TEAM: ["#2E1919", "#191B22"],
  CURSED: ["#261930", "#191B22"],
  TERMINAL: ["#2E1919", "#191B22"],
};
const BattleTile = ({
  battle,
  isHistory,
}: {
  battle: ICaseBattle;
  isHistory?: boolean;
}) => {
  const users = battle.users?.flat() ?? [];
  const { me } = useAppStore();

  const newSlots = useMemo(() => {
    switch (battle.playerMode) {
      case EBattlePlayerMode.ONE_V_ONE_V_ONE:
        return 3;
      case EBattlePlayerMode.ONE_V_ONE:
        return 2;
      case EBattlePlayerMode.TWO_V_TWO:
      case EBattlePlayerMode.ONE_V_ONE_V_ONE_V_ONE:
        return 4;
      default:
        return 2;
    }
  }, [battle.playerMode]);

  const currentRound = useMemo(() => {
    if (!battle || !battle.users || !battle.round) return 0;
    return battle.round - 1;
  }, [battle]);

  const borderColor =
    BorderColorsForBattleMode[
      battle.mode as keyof typeof BorderColorsForBattleMode
    ] || "#FFC91A";

  const [gradientStart, gradientEnd] = GradientColorsForBattleMode[
    battle.mode as keyof typeof GradientColorsForBattleMode
  ] || ["#2B2822", "#191B22"];

  const tileStyle = isHistory
    ? {
        background: "#191B22",
        boxShadow: "inset 0px 0px 0px 1px #202430",
      }
    : {
        background: `linear-gradient(90deg, ${gradientStart} 0%, ${gradientEnd} 19.88%)`,
        boxShadow: "inset 0px 0px 0px 1px #202430",
        borderLeftColor: borderColor,
      };

  const isWinner = useMemo(() => {
    if (!battle.winners || !me) return false;
    return battle?.winners?.winningTeamUsers?.includes(me.id || "");
  }, [battle.winners, me]);

  return (
    <div className="flex h-full flex-row gap-2">
      {isHistory && (
        <div
          className={cn(
            "flex items-center justify-center w-8 rounded-lg",
            isWinner
              ? "bg-green-4 border border-green-3"
              : "bg-red-4 border border-red-3",
          )}
        >
          <div className="flex items-center justify-center">
            {isWinner ? (
              <WinB className="size-4 text-green-400" />
            ) : (
              <Loss className="size-4 text-red-400" />
            )}
          </div>
        </div>
      )}

      <div
        className={cn(
          "relative flex flex-col md:flex-row w-full items-start md:items-center justify-between rounded-lg",
          "md:px-6 px-4 py-4 md:py-0 gap-4 md:gap-8 md:h-32",
          isHistory ? "" : "border-l-2",
        )}
        style={tileStyle}
      >
        <div className="w-full shrink-0 md:w-72">
          <BattleUsers
            battle={battle}
            users={users}
            newSlots={newSlots}
            isHistory={isHistory}
          />
        </div>
        <div className="h-24 w-full md:h-fit md:w-0 md:flex-1">
          <Cases
            cases={battle.cases}
            selector
            currentRound={currentRound}
            battle={battle}
            isHistory={isHistory}
          />
        </div>

        <div className="w-full shrink-0 md:w-56">
          <BattleInfo battle={battle} />
        </div>
      </div>
    </div>
  );
};
export default memo(BattleTile);
