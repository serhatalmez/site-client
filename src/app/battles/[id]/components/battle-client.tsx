/* eslint-disable no-console */
"use client";

import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import Drops from "@/app/battles/[id]/components/item-cards/drops";
import { CaseSpinner } from "@/components/case-spinner";
import { socket } from "@/config/socket";
import { ERoomType } from "@/constants/rooms";
import { SOUND_KEYS } from "@/constants/sounds";
import { useAppStore } from "@/features/app/store";
import {
  BattleSlots,
  BattleStates,
  EBattleMode,
  EBattlePlayerMode,
} from "@/features/battles/constants";
import type {
  CaseBattleInterface,
  CaseSkinInterface,
  CaseWithSkinsInterface,
  DetailedBattleUserInterface,
} from "@/features/battles/types";
import { soundManager } from "@/features/sound/sound-manager";
import { useSocket } from "@/hooks/useSocket";
import BattleDivider from "@/icons/battle_divider.svg";
import BattleDividerMobile from "@/icons/battle_divider_mobile.svg";
import Versus from "@/icons/versus.svg";
import VersusMobile from "@/icons/versus-mobile.svg";
import { cn } from "@/lib/utils";
import { getPriceColorKey } from "@/utils/price-to-color";

import { BattleHeader } from "./battle-header";
import { BattleSubHeader } from "./battle-subheader";
import PlayerStats from "./player-stats/player-stats";
import BattleFinished from "./screens/battle-finished";
import OverlayContainer from "./screens/container";
import Countdown from "./screens/countdown";
import { GameTie } from "./screens/og-post-game";
import PreparingState from "./screens/preparing-state";
import Spinner from "./spinner";

interface BattleProps {
  id: string;
  initialData: CaseBattleInterface;
}

const DROP_COLUMNS = {
  [EBattlePlayerMode.ONE_V_ONE]: "md:grid-cols-2 grid-cols-2",
  [EBattlePlayerMode.ONE_V_ONE_V_ONE]: "md:grid-cols-3 grid-cols-3",
  [EBattlePlayerMode.TWO_V_TWO]: "md:grid-cols-4 grid-cols-4",
  [EBattlePlayerMode.ONE_V_ONE_V_ONE_V_ONE]: "md:grid-cols-4 grid-cols-4",
};

export default function BattleClient({ id, initialData }: BattleProps) {
  const { me } = useAppStore(
    useShallow((state) => ({
      me: state.me,
    })),
  );

  useEffect(() => {
    socket.emit("leave_room", {
      roomType: ERoomType.SERVICE,
      value: "case",
    });

    socket.emit("join_room", {
      roomType: ERoomType.BATTLE,
      value: id,
    });

    return () => {
      socket.emit("leave_room", {
        roomType: ERoomType.BATTLE,
        value: id,
      });
    };
  }, [id]);

  const [battle, setBattle] = useState<CaseBattleInterface>(initialData);

  const [isTie, setIsTie] = useState<boolean>(false);

  const [usersWithSlots, setUsersWithSlots] = useState<
    DetailedBattleUserInterface[]
  >([]);

  const slots = useMemo(() => {
    return BattleSlots[battle.userMode || EBattlePlayerMode.ONE_V_ONE];
  }, [battle.userMode]);

  const totalRounds = useMemo(() => {
    return battle.cases.reduce((acc, curr) => acc + (curr.amount || 0), 0);
  }, [battle.cases]);

  const flatCases = useMemo(() => {
    return battle.cases.reduce<CaseWithSkinsInterface[]>((acc, caseItem) => {
      return acc.concat(Array(caseItem.amount || 1).fill(caseItem));
    }, []);
  }, [battle.cases]);

  const variant = useMemo(() => {
    if (battle.battleMode === EBattleMode.GROUP) {
      return "group";
    }

    if (battle.userMode === EBattlePlayerMode.TWO_V_TWO) {
      return "team";
    }

    return "normal";
  }, [battle.battleMode, battle.userMode]);

  const activeRound = useMemo(() => {
    if (battle.state !== BattleStates.PLAYING) return -1;

    if (!battle.activeRound) return 0;

    return battle.activeRound;
  }, [battle.activeRound, battle.state]);

  const currentCase = useMemo(() => {
    return flatCases[(battle.activeRound || 1) - 1 || 0];
  }, [battle.activeRound, flatCases]);

  const filledDrops = useMemo(() => {
    if (!battle || !flatCases) return [];

    // dont touch
    const finalDrops = battle.users
      .sort((a, b) => a.seat - b.seat)
      .map((user) => {
        // dont touch
        const userDrops = user.drops.map((dropId, index) => {
          const currentCase = flatCases[index];

          const foundItem = currentCase.skins.find(
            (item: CaseSkinInterface) => item.id === dropId,
          );

          if (!foundItem) return currentCase.skins[0];
          foundItem.color = getPriceColorKey(
            foundItem.price,
            currentCase.price,
          );

          foundItem.caseUrl = currentCase.imageUrl;
          foundItem.caseName = currentCase.name;

          return foundItem;
        });

        return userDrops.flat();
      });

    return finalDrops;
  }, [battle, flatCases]);

  const totalWinnings = useMemo(() => {
    return battle.users.reduce((total, user) => {
      const userDrops = filledDrops[user.seat];
      if (!userDrops) return total;
      return (
        total +
        userDrops.reduce((userTotal, drop) => {
          if (!drop) return userTotal;
          return userTotal + drop.price;
        }, 0)
      );
    }, 0);
  }, [battle.users, filledDrops]);

  useEffect(() => {
    socket.emit("join_room", {
      roomType: ERoomType.BATTLE,
      value: id,
    });

    return () => {
      socket.emit("leave_room", {
        roomType: ERoomType.BATTLE,
        value: id,
      });
    };
  }, [id]);

  const calculateWinningPercentage = useCallback(
    (userId: string) => {
      if (!battle || !filledDrops || totalWinnings === 0) return 0;

      const user = battle.users.find((user) => user.id === userId);

      if (!user) return 0;

      const userDrops = filledDrops[user.seat].filter((drop, index) => {
        const isPastRound =
          battle.state === BattleStates.PLAYING && activeRound - 1 !== index;

        const shouldShow =
          battle.state === BattleStates.FINISHED || isPastRound;

        if (!shouldShow) return false;

        return drop !== undefined;
      });

      if (!userDrops) return 0;

      const userTotal = userDrops.reduce((total, drop) => {
        if (!drop) return total;
        return total + drop.price;
      }, 0);

      if (battle.isCrazy) {
        // For cursed mode, calculate based on inverted values (1 / totalValue)

        const totalInvertedScore = Object.values(filledDrops).reduce(
          (acc, drops) => {
            if (!drops) return acc;

            const playerTotal = drops.reduce((total, drop, index) => {
              const isPastRound =
                battle.state === BattleStates.PLAYING &&
                activeRound - 1 !== index;

              const shouldShow =
                battle.state === BattleStates.FINISHED || isPastRound;

              if (!shouldShow) return total;

              if (!drop) return total;
              return total + drop.price;
            }, 0);

            return acc + (playerTotal > 0 ? 1 / playerTotal : 0);
          },
          0,
        );

        if (totalInvertedScore === 0 || userTotal === 0) return 0;

        return (1 / userTotal / totalInvertedScore) * 100;
      } else {
        // For normal mode, calculate based on direct values
        return (userTotal / totalWinnings) * 100;
      }
    },
    [battle, filledDrops, totalWinnings],
  );

  const calculateAmountWon = useCallback(
    (userId: string) => {
      if (!battle) return 0;
      if (!filledDrops) return 0;

      const user = battle.users.find((user) => user.id === userId);

      if (!user) return 0;

      const userDrops = filledDrops[user.seat];

      if (!userDrops) return 0;

      return userDrops.reduce((total, drop, index) => {
        if (!drop) return total;

        const isPastRound =
          battle.state === BattleStates.PLAYING && activeRound - 1 !== index;

        const shouldShow =
          battle.state === BattleStates.FINISHED || isPastRound;

        if (!shouldShow) return total;

        return total + drop.price;
      }, 0);
    },
    [battle, filledDrops],
  );

  function getPlayerAmountWon(playerId: string): {
    amount: number;
    type: "coins" | "percentage";
  } {
    if (battle.battleMode === EBattleMode.JACKPOT) {
      return {
        amount: calculateWinningPercentage(playerId),
        type: "percentage",
      };
    }

    return {
      amount: calculateAmountWon(playerId),
      type: "coins",
    };
  }

  useSocket({
    event: "game:battles:update",
    handler: (updatedBattle: Partial<CaseBattleInterface>) => {
      if (updatedBattle.id !== id) return;

      setBattle((prev) => ({
        ...prev!,
        ...updatedBattle,
        spin: false,
      }));
    },
  });

  useSocket({
    event: "game:battles:round",
    handler: (roundData: {
      id: string;
      activeRound: number;
      drops: {
        userId: string;
        itemId: string;
      }[];
      duration: number;
    }) => {
      if (roundData.id !== id) return;

      setBattle((prev) => ({
        ...prev!,
        spin: true,
        activeRound: roundData.activeRound,
        duration: roundData.duration,
        users: prev!.users.map((user) => ({
          ...user,
          drops: [
            ...user.drops,
            Number(
              roundData.drops?.find((drop) => drop.userId === user.id)?.itemId,
            ),
          ],
        })),
      }));
    },
  });

  useSocket({
    event: "game:battles:round:end",
    handler: (roundData: { activeRound: number; id: string }) => {
      if (roundData.id !== id) return;

      setBattle((prev) => ({
        ...prev!,
        activeRound: roundData.activeRound,
        spin: false,
      }));
    },
  });

  useSocket({
    event: "game:battles:post_game",
    handler: (updatedBattle: CaseBattleInterface) => {
      if (updatedBattle.id !== id) return;

      if (updatedBattle.isTie) {
        setIsTie(updatedBattle.isTie);
      }

      setBattle((prev) => ({
        ...prev!,
        ...updatedBattle,
        spin: false,
        activeRound: -1,
      }));
    },
  });

  useSocket({
    event: "game:battles:join",
    handler: ({
      user,
      battleId,
    }: {
      user: DetailedBattleUserInterface;
      battleId: string;
    }) => {
      if (!battle || battleId !== id) return;

      soundManager.play(SOUND_KEYS.PLAYER_JOIN);

      setBattle((prev) => ({
        ...prev!,
        users: prev!.users.some((u) => u.id === user.id)
          ? prev!.users
          : [...prev!.users, user],
      }));
    },
  });

  useEffect(() => {
    const usersWithSlots = Array.from({ length: slots || 0 }, (_, index) => {
      return (
        battle.users.find((user) => user.seat === index) || {
          id: `empty-${index}`,
          seat: index,
          isEmpty: true,
        }
      );
    }) as DetailedBattleUserInterface[];

    setUsersWithSlots(usersWithSlots);
  }, [battle.users, slots]);

  return (
    <div className="relative flex size-full flex-col items-center gap-3 ">
      {/* header */}
      <div className="relative flex w-full flex-col items-center gap-3">
        <div className="relative z-10 w-full md:mb-2">
          <BattleHeader battle={battle} />
        </div>
        <div className="absolute left-1/2 top-0 z-20 flex w-full max-w-[700px] -translate-x-1/2 items-center justify-center">
          <BattleSubHeader
            cases={battle.cases}
            currentRound={activeRound - 1}
            totalRounds={totalRounds}
          />
        </div>
      </div>

      {/* main game */}
      <CaseSpinner
        variant={variant}
        showArrows={battle.state === BattleStates.PLAYING && !isTie}
        overlay={
          <>
            <BattleFinished battle={battle} currentState={battle.state} />

            {battle.state === BattleStates.PLAYING &&
              !isTie &&
              usersWithSlots.slice(0, -1).map((_, index) => {
                const isEven = index % 2 === 0;
                const isTeamMode =
                  (isEven &&
                    initialData.userMode === EBattlePlayerMode.TWO_V_TWO) ||
                  initialData.battleMode === EBattleMode.GROUP;

                const DesktopIcon = isTeamMode ? BattleDivider : Versus;
                const MobileIcon = isTeamMode
                  ? BattleDividerMobile
                  : VersusMobile;

                return (
                  <div
                    key={`divider-${index}`}
                    className="absolute z-30 flex h-full w-[21px] flex-col items-center justify-center"
                    style={{
                      left: `${((index + 1) / usersWithSlots.length) * 100}%`,
                      transform: "translateX(-50%)",
                    }}
                  >
                    <DesktopIcon className="hidden h-full w-[24px] md:block" />
                    <MobileIcon className="absolute mt-4 h-[74px] w-[21px] md:hidden" />
                  </div>
                );
              })}

            <OverlayContainer className="absolute z-30 flex size-full flex-wrap items-center justify-center p-2">
              {battle.state === BattleStates.COUNTDOWN && (
                <Countdown
                  eosBlockId={battle.eosBlockId}
                  publicSeed={battle.publicSeed}
                  countFrom={3}
                />
              )}

              {isTie &&
                battle.winners &&
                battle.state !== BattleStates.FINISHED && (
                  <GameTie
                    users={battle.users}
                    mode={battle.userMode}
                    winners={battle.winners.winningTeamUsers}
                    seed={battle.serverSeed + battle.eosBlockId}
                    userChances={usersWithSlots.map((user) => ({
                      id: user.id,
                      chance: calculateWinningPercentage(user.id),
                    }))}
                    isJackpot={battle.battleMode === EBattleMode.JACKPOT}
                  />
                )}
            </OverlayContainer>
          </>
        }
      >
        {usersWithSlots.map((user) => (
          <div
            className="pointer-events-none relative z-20 flex size-full items-center justify-center"
            key={user.id}
          >
            {battle.state === BattleStates.PLAYING && !isTie && (
              <Spinner
                key={`spinner-${user.id}-${user.isBot ? "bot" : "user"}`}
                battle={battle}
                user={user}
                drops={filledDrops[user.seat]}
                seat={user.seat}
                currentRound={activeRound - 1}
                currentCase={currentCase}
                currentBattleState={battle.state}
                localClientId={me?.id || ""}
                isGoldenSpin={battle.isGoldenSpin}
                isFastSpin={battle.isFastSpin}
              />
            )}
            {battle.state === BattleStates.PREPARING && (
              <PreparingState
                key={`preparing-state-${user.id}`}
                battleId={id}
                localClientId={me?.id || ""}
                user={user}
                users={usersWithSlots}
                isSelf={me?.id === battle.createdBy}
                joinPrice={battle.joinCost}
                playerCount={battle.users.length}
                slots={slots}
                className="pointer-events-auto"
              />
            )}
          </div>
        ))}
      </CaseSpinner>
      {/* player stats */}
      <div
        className={cn(
          "px-1.5 grid md:gap-3 w-full h-[136px] md:h-[56px] gap-1",
          DROP_COLUMNS[battle.userMode],
        )}
      >
        {usersWithSlots.map((user) => (
          <div key={`player-${user.seat}-${user.id}`}>
            <PlayerStats
              user={user}
              playerMode={battle.userMode}
              seat={user.seat}
              amount={getPlayerAmountWon(user.id)}
            />
          </div>
        ))}
      </div>

      {/* drops */}
      <div
        className={cn(
          "px-1.5 grid md:gap-3 w-full h-full gap-1",
          DROP_COLUMNS[battle.userMode],
        )}
      >
        {usersWithSlots.map((user) => (
          <div
            key={`drops-${user.id}`}
            className="relative mt-0 grid w-full grid-cols-1 justify-between gap-3 overflow-hidden"
          >
            <Drops
              key={`player-${user.seat}}-${user.id}`}
              drops={filledDrops[user.seat]}
              currentState={battle.state}
              totalRounds={totalRounds}
              lastRoundId={activeRound - 1}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
