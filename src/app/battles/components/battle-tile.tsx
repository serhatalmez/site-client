"use client";

import Image from "next/image";
import Link from "next/link";
import { memo, useMemo } from "react";

import { Cases } from "@/app/battles/[id]/components/cases";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Icons } from "@/constants/icons";
import {
  BattleModeColors,
  BattleModeIcons,
  EBattleMode,
  EBattlePlayerMode,
} from "@/features/battles/constants";
import type { IBattleUser, ICaseBattle } from "@/features/battles/types";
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
              className="size-10 rounded-md border border-[#313643]"
              width={40}
              height={40}
              style={{ objectFit: "cover" }}
            />
          </div>
        ) : (
          <div className="flex size-10 shrink-0 items-center justify-center rounded-md border border-gray-secondary bg-[#13141B]">
            <span className="text-base font-semibold text-[#313643]">?</span>
          </div>
        )}

        {shouldShowVs && (
          <span className="text-xs font-semibold text-[#707689]">VS</span>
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
  }: {
    battle: ICaseBattle;
    users: IBattleUser[];
    newSlots: number;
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
        <div className="flex items-center gap-2 md:gap-4">
          <div className={cn("flex items-center gap-2", colortext)}>
            <Icon className="size-3.5" />
            <span className="text-sm font-bold capitalize text-white md:text-base">
              {battle.mode === EBattleMode.JACKPOT ||
              battle.mode === EBattleMode.TERMINAL
                ? battle.playerMode === EBattlePlayerMode.TWO_V_TWO
                  ? "Team"
                  : "Normal"
                : battle.mode.charAt(0).toUpperCase() +
                  battle.mode.slice(1).toLowerCase()}
            </span>
          </div>

          <div className="flex items-center gap-1 md:gap-2">
            {battle.isPrivate && (
              <div className="flex size-7 items-center justify-center rounded-full bg-[#46242B]">
                <Icons.TierLocked className="size-3.5 text-[#FF7676]" />
              </div>
            )}
            {battle.isCrazy && (
              <div className="flex size-7 items-center justify-center rounded-full bg-[#38325A]">
                <Icons.BattleCursed className="size-3.5 text-[#9C7BFF]" />
              </div>
            )}
            {battle.mode === EBattleMode.TERMINAL && (
              <div className="flex size-7 items-center justify-center rounded-full bg-[#463D20]">
                <Icons.Warning className="size-3.5 text-gold-main" />
              </div>
            )}
            {battle.mode === EBattleMode.JACKPOT && (
              <div className="flex size-7 items-center justify-center rounded-full bg-[#25392E]">
                <Icons.clover className="size-3.5 text-[#58F67B]" />
              </div>
            )}

            {battle.isGoldenSpin && (
              <div className="flex size-7 items-center justify-center rounded-full bg-[#463D20]">
                <Icons.Logo className="size-3.5 text-gold-main" />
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
    <div className="flex flex-col gap-1 md:gap-2">
      <Label className="text-xs font-normal text-[#707689] md:text-sm">
        Battle Cost
      </Label>
      <div className="flex items-center gap-1.5 md:gap-2">
        <Icons.Coin className="size-3.5" />
        <span className="text-sm font-bold text-white md:text-base">
          {battle.isFunded ? "Free" : commafy(battle.joinCost)}
        </span>
      </div>
    </div>

    <Link href={`/battles/${battle.id}`} className="w-24 md:w-auto">
      <Button
        className="h-8 w-full rounded-md text-sm  md:h-10 md:w-24"
        variant={
          battle.state === "FINISHED"
            ? "secondary"
            : battle.mode === "GROUP"
              ? "deposit"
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

const BattleTile = ({ battle }: { battle: ICaseBattle }) => {
  const users = battle.users?.flat() ?? [];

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
    if (!battle || !battle.users) return 0;
    return battle.users[0]?.drops?.length - 1 || 0;
  }, [battle]);

  const borderColor =
    BorderColorsForBattleMode[
      battle.mode as keyof typeof BorderColorsForBattleMode
    ] || "#FFC91A";

  const [gradientStart, gradientEnd] = GradientColorsForBattleMode[
    battle.mode as keyof typeof GradientColorsForBattleMode
  ] || ["#2B2822", "#191B22"];

  return (
    <div
      className={cn(
        "relative flex flex-col md:flex-row w-full items-start md:items-center justify-between rounded-lg",
        "md:px-6 px-4 py-4 md:py-0 gap-4 md:gap-8 md:h-32",
        "border-l-2",
      )}
      style={{
        background: `linear-gradient(90deg, ${gradientStart} 0%, ${gradientEnd} 19.88%)`,
        boxShadow: "inset 0px 0px 0px 1px #202430",
        borderLeftColor: borderColor,
      }}
    >
      <div className="w-full shrink-0 md:w-72">
        <BattleUsers battle={battle} users={users} newSlots={newSlots} />
      </div>
      <div className="w-full md:flex-1">
        <Cases
          cases={battle.cases}
          selector
          currentRound={currentRound}
          battle={battle}
        />
      </div>

      <div className="w-full shrink-0 md:w-56">
        <BattleInfo battle={battle} />
      </div>
    </div>
  );
};

export default memo(BattleTile);
