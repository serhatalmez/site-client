/* eslint-disable no-console */
/* eslint-disable import/order */
/* eslint-disable simple-import-sort/imports */
"use client";

import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { useParams } from "next/navigation";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { BattleHeader } from "@/app/battles/[id]/components/battle-header";
import Drops from "@/app/battles/[id]/components/drops";
import PlayerStats from "@/app/battles/[id]/components/player-stats/player-stats";
import Countdown from "@/app/battles/[id]/components/screens/countdown";
import getRoundTiming from "@/app/battles/utils/get-round-timing";
import { SpinnerOverlay } from "@/components/spinner-overlay";
import GameSpinner from "@/components/unified-game-spinner";
import { socket } from "@/config/socket";
import { ERoomType } from "@/features/app/constants/rooms";
import { SOUND_KEYS } from "@/features/app/constants/sounds";
import { useDeviceSize } from "@/features/app/hooks/useMobile";
import { useAppStore } from "@/features/app/store";
import {
  BattleSlots,
  BattleStates,
  EBattleMode,
  EBattlePlayerMode,
} from "@/features/battles/constants";
import { getBattleWithId } from "@/features/battles/domain";
import type {
  CaseBattleInterface,
  CaseSkinInterface,
  CaseWithSkinsInterface,
  DetailedBattleUserInterface,
  TieBreakerUserInterface,
} from "@/features/battles/types";
import { soundManager } from "@/features/sound/sound-manager";
import { useDebug } from "@/hooks/useDebug";
import { useSocket } from "@/hooks/useSocket";
import { useRoundQueue } from "@/hooks/useRoundQueue";
import ChevronUp from "@/icons/arrow_up.svg";
import BattleDivider from "@/icons/battle_divider.svg";
import BattleDividerHorizontal from "@/icons/battle_divider_horizontal.svg";
import BattleDividerMobile from "@/icons/battle_divider_mobile.svg";
import Versus from "@/icons/versus.svg";
import VersusMobile from "@/icons/versus-mobile.svg";
import { cn } from "@/lib/utils";
import botToName from "@/utils/bot-to-name";
import { getPriceColorKey } from "@/utils/price-to-color";

import BattleFinished from "./screens/battle-finished";
import { GameTie } from "./screens/og-post-game";
import PreparingState from "./screens/preparing-state";

const DROP_COLUMNS = {
  [EBattlePlayerMode.ONE_V_ONE]: "md:grid-cols-2 grid-cols-2",
  [EBattlePlayerMode.ONE_V_ONE_V_ONE]: "md:grid-cols-3 grid-cols-3",
  [EBattlePlayerMode.TWO_V_TWO]: "md:grid-cols-4 grid-cols-4",
  [EBattlePlayerMode.ONE_V_ONE_V_ONE_V_ONE]: "md:grid-cols-4 grid-cols-4",
  [EBattlePlayerMode.THREE_V_THREE]: "grid-cols-3",
};

export default function BattleClient() {
  const { id } = useParams<{ id: string }>();
  const { isMobile } = useDeviceSize();
  const { me, serverInfo } = useAppStore(
    useShallow((state) => ({
      me: state.me,
      serverInfo: state.serverInfo,
    })),
  );

  const [battle, setBattle] = useState<CaseBattleInterface | null>(null);
  const [collapsed, setCollapsed] = useState<boolean[]>([false, false]);

  const {
    data: battleData,
    isFetching: _isFetching,
    isSuccess: isBattleSuccess,
    refetch: refetchBattle,
  } = useQuery({
    queryKey: ["battle", id],
    queryFn: ({ queryKey }) => getBattleWithId({ id: queryKey[1] as string }),
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    enabled: false,
    refetchOnMount: false,
    refetchInterval: 10000,
  });

  useEffect(() => {
    if (id) {
      refetchBattle();
    }
  }, [id, refetchBattle]);

  useEffect(() => {
    if (isBattleSuccess && battleData) {
      setBattle(battleData.data);
    }
  }, [isBattleSuccess, battleData]);

  useEffect(() => {
    if (!battle?.id) return;

    socket.emit("leave_room", {
      roomType: ERoomType.SERVICE,
      value: "case",
    });

    socket.emit("join_room", {
      roomType: ERoomType.BATTLE,
      value: battle.id,
    });

    return () => {
      socket.emit("leave_room", {
        roomType: ERoomType.BATTLE,
        value: battle.id,
      });
    };
  }, [battle?.id]);

  const [isTie, setIsTie] = useState<boolean>(false);

  const { enqueueRound, enqueuePostGame, onSpinnerFinish, onRoundEnd } =
    useRoundQueue({
      battle,
      setBattle,
      onPostGame: (updatedBattle) => {
        if (updatedBattle.isTie) {
          setIsTie(true);
        } else if (updatedBattle.isTie === false) {
          setIsTie(false);
        }
      },
    });

  const [usersWithSlots, setUsersWithSlots] = useState<
    DetailedBattleUserInterface[]
  >([]);

  const slots = useMemo(() => {
    return BattleSlots[battle?.userMode || EBattlePlayerMode.ONE_V_ONE];
  }, [battle?.userMode]);

  const totalRounds = useMemo(() => {
    return battle?.cases.reduce((acc, curr) => acc + (curr.amount || 0), 0);
  }, [battle?.cases]);

  const flatCases = useMemo(() => {
    return battle?.cases.reduce<CaseWithSkinsInterface[]>((acc, caseItem) => {
      return acc.concat(Array(caseItem.amount || 1).fill(caseItem));
    }, []);
  }, [battle?.cases]);

  const isTwoRows = useMemo(() => {
    return battle?.userMode === EBattlePlayerMode.THREE_V_THREE;
  }, [battle?.userMode]);

  const variant = useMemo(() => {
    if (battle?.battleMode === EBattleMode.GROUP) {
      return "group";
    }

    if (
      battle?.userMode === EBattlePlayerMode.TWO_V_TWO ||
      battle?.userMode === EBattlePlayerMode.THREE_V_THREE
    ) {
      return "team";
    }

    return "normal";
  }, [battle?.battleMode, battle?.userMode]);

  const activeRound = useMemo(() => {
    if (battle?.state !== BattleStates.PLAYING) return -1;

    if (!battle?.activeRound) return 0;

    return battle?.activeRound;
  }, [battle?.activeRound, battle?.state]);

  const currentCase = useMemo(() => {
    return flatCases?.[(battle?.activeRound || 1) - 1 || 0];
  }, [battle?.activeRound, flatCases]);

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

          if (!foundItem) {
            refetchBattle();
            const lowestValueItem = currentCase.skins.reduce((prev, curr) => {
              if (!prev) return curr;
              return curr.price < prev.price ? curr : prev;
            }, currentCase.skins[0]);

            return lowestValueItem;
          }

          foundItem.color = getPriceColorKey(
            foundItem.price,
            currentCase.price,
          );

          foundItem.caseUrl = currentCase.imageUrl;
          foundItem.caseName = currentCase.name;

          return foundItem;
        });

        return userDrops;
      });

    return finalDrops;
  }, [battle, flatCases, refetchBattle]);

  const totalWinnings = useMemo(() => {
    return (
      battle?.users.reduce((total, user) => {
        const userDrops = filledDrops[user.seat];
        if (!userDrops) return total;
        return (
          total +
          userDrops.reduce((userTotal, drop) => {
            if (!drop) return userTotal;
            return userTotal + drop.price;
          }, 0)
        );
      }, 0) || 0
    );
  }, [battle?.users, filledDrops]);
  const { log } = useDebug(`BATTLE-CLIENT`);

  // log battle state
  useEffect(() => {
    log(`battle state: ${battle?.state}`);
  }, [battle?.state, log]);

  // Using GameTie for tie-breaker UI; derive winners directly in component props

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
    [battle, filledDrops, totalWinnings, activeRound],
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
    [battle, filledDrops, activeRound],
  );

  const handleReplayBattle = useCallback(() => {
    if (!battle) return;
    let replayIsTie = false;

    if (battle.isTie || isTie || battle.battleMode === EBattleMode.JACKPOT) {
      replayIsTie = true;
      setIsTie(false);
    }

    const battleBeforeReplay = battle;
    const usersBeforeReplay = battle.users as DetailedBattleUserInterface[];

    if (serverInfo?.caseTimings === undefined) return;
    if (totalRounds === undefined) return;

    // Compute per-round target skins (for id) and durations for UI
    const roundSkins = Array.from(
      { length: totalRounds || 0 },
      (_, roundIndex) => filledDrops.map((userDrops) => userDrops[roundIndex]),
    );

    const roundCases = battle?.cases.reduce<CaseWithSkinsInterface[][]>(
      (acc, caseItem) => {
        return acc.concat(
          Array(caseItem.amount || 1).fill(
            caseItem.skins.length > 0
              ? caseItem
              : {
                  ...caseItem,
                  skins: [
                    {
                      id: -1,
                      imageUrl: caseItem.imageUrl,
                      price: caseItem.price || 0,
                      color: getPriceColorKey(
                        caseItem.price || 0,
                        caseItem.price,
                      ),
                    },
                  ],
                },
          ),
        );
      },
      [],
    );

    const roundTimings = getRoundTiming(
      battle.isGoldenSpin || false,
      battle.isFastSpin || false,
      roundSkins,
      totalRounds || 0,
      serverInfo?.caseTimings,
      roundCases.flat(),
    );

    // Reset to playing state with empty drops; queue will append per round
    setBattle((prev) => ({
      ...prev!,
      state: BattleStates.PLAYING,
      activeRound: 0,
      users: prev!.users.map((user) => ({ ...user, drops: [] })),
    }));

    // Enqueue all rounds; the queue ensures strict ordering and waits for spinner finishes
    for (let r = 1; r <= (totalRounds || 0); r++) {
      const duration =
        roundTimings[r - 1] === undefined ? 8000 : roundTimings[r - 1].duration;

      const drops = usersBeforeReplay.map((u) => {
        const skin = filledDrops[u.seat]?.[r - 1];
        return { userId: u.id, itemId: String(skin?.id ?? -1) };
      });

      enqueueRound({
        id: battleBeforeReplay.id,
        activeRound: r,
        drops,
        duration,
        // mark as replay so queue doesn't wait for socket round:end
        isReplay: true,
      });
    }

    // After rounds, enqueue post-game (tie or normal)
    if (replayIsTie) {
      enqueuePostGame({ ...battleBeforeReplay, isTie: true });
    } else {
      enqueuePostGame(battleBeforeReplay);
    }
  }, [
    battle,
    totalRounds,
    filledDrops,
    serverInfo?.caseTimings,
    isTie,
    enqueueRound,
    enqueuePostGame,
  ]);

  function getPlayerAmountWon(playerId: string): {
    amount: number;
    type: "coins" | "percentage";
  } {
    if (battle?.battleMode === EBattleMode.JACKPOT) {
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
      if (updatedBattle.id !== battle?.id) return;

      // Sanitize: do not let queue-managed fields be overridden here
      setBattle((prev) => {
        if (!prev) return prev;
        const {
          activeRound: _activeRound,
          spin: _spin,
          users: updatedUsers,
          ...rest
        } = updatedBattle;

        let mergedUsers = prev.users;
        if (updatedUsers && Array.isArray(updatedUsers)) {
          mergedUsers = prev.users.map((u) => {
            const upd = updatedUsers.find((x) => x.id === u.id);
            return upd ? { ...u, ...upd, drops: u.drops } : u;
          });
        }

        return {
          ...prev,
          ...rest,
          users: mergedUsers,
        };
      });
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
      if (roundData.id !== battle?.id) return;
      // Enqueue the round; the queue will mutate battle when it starts processing
      enqueueRound(roundData);
    },
  });

  useSocket({
    event: "game:battles:round:end",
    handler: (roundData: { activeRound: number; id: string }) => {
      if (roundData.id !== battle?.id) return;
      // Signal queue that the server marked this round as ended; queue will complete only when spinners also finished
      onRoundEnd(roundData.activeRound);
    },
  });

  useSocket({
    event: "game:battles:post_game",
    handler: (updatedBattle: CaseBattleInterface) => {
      if (updatedBattle.id !== battle?.id) return;
      // Enqueue post-game; will apply after queue drains
      enqueuePostGame(updatedBattle);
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
      if (!battle || battleId !== battle?.id) return;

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
        battle?.users.find((user) => user.seat === index) || {
          id: `empty-${index}`,
          seat: index,
          isEmpty: true,
        }
      );
    }) as DetailedBattleUserInterface[];

    setUsersWithSlots(usersWithSlots);
  }, [battle?.users, slots]);

  if (!battle) {
    return null;
  }

  const _userChances = usersWithSlots.map((user) => ({
    id: user.id,
    chance: calculateWinningPercentage(user.id),
  }));

  //helper function to check waitForOtherGold
  function waitForOtherGold(user: DetailedBattleUserInterface) {
    return (() => {
      const roundIndex = (activeRound || 1) - 1;
      const thisDrop = filledDrops[user.seat]?.[roundIndex];
      const isThisGold = !!(
        battle?.isGoldenSpin &&
        currentCase?.price &&
        thisDrop &&
        thisDrop.price >= (currentCase.price || 0) * 3
      );
      const anyOtherGold = usersWithSlots.some((u) => {
        if (u.seat === user.seat) return false;
        const d = filledDrops[u.seat]?.[roundIndex];
        return !!(
          battle?.isGoldenSpin &&
          currentCase?.price &&
          d &&
          d.price >= (currentCase.price || 0) * 3
        );
      });
      return anyOtherGold && !isThisGold;
    })();
  }

  const showDividers = battle.state === BattleStates.PLAYING && !isTie;

  const overlayContent = (
    <>
      {showDividers &&
        usersWithSlots.slice(0, -1).map((_, index) => {
          const isEven = index % 2 === 0;
          const isTeamMode =
            (isEven && battle.userMode === EBattlePlayerMode.TWO_V_TWO) ||
            battle.battleMode === EBattleMode.GROUP;

          let DesktopIcon = isTeamMode ? BattleDivider : Versus;
          let MobileIcon = isTeamMode ? BattleDividerMobile : VersusMobile;

          if (isTwoRows) {
            if (index !== 0) return null;

            DesktopIcon = BattleDividerHorizontal;
            MobileIcon = BattleDividerHorizontal;
          }

          return (
            <div
              key={`divider-${index}`}
              className={cn(
                "absolute z-30 flex h-full w-[21px] flex-col items-center justify-center",
                isTwoRows && "!w-[250px]",
              )}
              style={{
                left: `${isTwoRows ? 50 : ((index + 1) / usersWithSlots.length) * 100}%`,
                transform: "translateX(-50%)",
              }}
            >
              <DesktopIcon
                className={cn(
                  "hidden h-full w-[24px] md:block",
                  isTwoRows && "!w-[250px] !block",
                )}
              />
              <MobileIcon
                className={cn(
                  "absolute mt-4 h-[74px] w-[21px] md:hidden",
                  isTwoRows && "!hidden",
                )}
              />
            </div>
          );
        })}

      {battle.state === BattleStates.FINISHED && !isTie && (
        <BattleFinished
          battle={battle}
          currentState={battle.state}
          handleReplayBattle={handleReplayBattle}
        />
      )}

      {battle.state === "COUNTDOWN" && (
        <Countdown
          eosBlockId={battle.eosBlockId}
          publicSeed={battle.publicSeed}
          countFrom={3}
        />
      )}

      {isTie && (
        <GameTie
          users={battle.users as TieBreakerUserInterface[]}
          winners={battle.winners?.winningTeamUsers || []}
          mode={battle.userMode}
          seed={battle.publicSeed ?? undefined}
          userChances={
            battle.battleMode === EBattleMode.JACKPOT ? _userChances : undefined
          }
          isJackpot={battle.battleMode === EBattleMode.JACKPOT}
          onComplete={() => {
            // Clear tie to allow finished state UI to render
            setIsTie(false);
            // Ensure battle state is set to finished if server hasn’t sent it yet
            setBattle((prev) =>
              prev
                ? {
                    ...prev,
                    state: BattleStates.FINISHED,
                    activeRound: -1,
                  }
                : prev,
            );
          }}
        />
      )}
    </>
  );

  return (
    <div className="relative flex size-full flex-col items-center gap-3">
      <div className="relative flex w-full flex-col items-center gap-3">
        <div className="relative z-10 w-full md:mb-2">
          <BattleHeader
            battle={battle}
            flatCases={flatCases as CaseWithSkinsInterface[]}
            currentRound={activeRound - 1}
            totalRounds={totalRounds || 0}
          />
        </div>
      </div>

      <SpinnerOverlay
        className={cn("w-full", isMobile ? "min-h-[370px]" : "")}
        variant={variant}
        twoRows={isTwoRows}
        vertical={true}
        overlay={overlayContent}
      >
        <div
          className={cn(
            "flex size-full items-stretch ",
            // For 3v3, lay out six spinners in a 3x2 grid
            isTwoRows ? "grid grid-cols-3 grid-rows-2" : "flex-row",
          )}
        >
          {usersWithSlots.map((user) => (
            <div
              className="relative z-20 flex size-full items-center justify-center"
              key={user.id}
            >
              {battle.state === BattleStates.PREPARING && (
                <PreparingState
                  key={`preparing-state-${user.id}`}
                  battleId={battle.id}
                  localClientId={me?.id || ""}
                  user={user}
                  users={usersWithSlots}
                  isSelf={me?.id === battle.createdBy}
                  joinPrice={battle.joinCost}
                  playerCount={battle.users.length}
                  isFunded={battle.isFunded}
                  percentFunded={battle.percentFunded || 0}
                  slots={slots}
                  className="pointer-events-auto"
                />
              )}
              <GameSpinner
                key={`spinner-${user.id}-${user.isBot ? "bot" : "user"}-${activeRound}`}
                gameMode="battle"
                drop={filledDrops[user.seat]?.[activeRound - 1] ?? null}
                crate={currentCase as CaseWithSkinsInterface}
                seat={user.seat}
                round={activeRound}
                orientation="vertical"
                isGoldenSpin={battle.isGoldenSpin}
                isFastSpin={battle.isFastSpin}
                waitForOtherGold={waitForOtherGold(user)}
                onFinish={() => onSpinnerFinish(user.seat)}
              />
            </div>
          ))}
        </div>
      </SpinnerOverlay>

      {battle.userMode !== EBattlePlayerMode.THREE_V_THREE ? (
        <>
          <div
            className={cn(
              "grid md:gap-2 w-full gap-2",
              DROP_COLUMNS[battle.userMode],
            )}
          >
            {usersWithSlots.map((user) => (
              <PlayerStats
                key={`player-stats-${user.id}`}
                user={user}
                playerMode={battle.userMode}
                seat={user.seat}
                amount={getPlayerAmountWon(user.id)}
              />
            ))}
          </div>

          <div
            className={cn(
              "grid md:gap-2 w-full gap-2 overflow-y-auto max-h-[470px]",
              DROP_COLUMNS[battle.userMode],
            )}
          >
            {usersWithSlots.map((user) => (
              <div key={`drops-${user.id}`} className="w-full">
                <Drops
                  key={`player-${user.seat}-${user.id}`}
                  drops={filledDrops[user.seat]}
                  currentState={battle.state}
                  playerMode={battle.userMode}
                  totalRounds={totalRounds || 0}
                  lastRoundId={activeRound - 1}
                />
              </div>
            ))}
          </div>
        </>
      ) : (
        <>
          {[0, 1].map((teamIndex) => (
            <div
              key={`team-${teamIndex}`}
              className="flex w-full flex-col gap-1"
            >
              <div
                className="-mt-1 flex w-full cursor-pointer items-center justify-between gap-3 rounded bg-dark-1 p-3"
                onClick={() =>
                  setCollapsed((prev) =>
                    prev.map((val, idx) => (idx === teamIndex ? !val : val)),
                  )
                }
              >
                <div className="flex items-center gap-3">
                  {collapsed[teamIndex] ? (
                    <ChevronUp className="size-3.5 text-light-3" />
                  ) : (
                    <ChevronUp className="size-3.5 rotate-180 text-light-3" />
                  )}

                  <div className="flex -space-x-1.5">
                    {usersWithSlots
                      .filter((u) => (u.seat < 3 ? 0 : 1) === teamIndex)
                      .map((user) => (
                        <Image
                          key={`pfp-${user.id}`}
                          src={
                            user.avatar ||
                            `https://cdn.csgold.bet/assets/v2/battle/bot-profile.svg`
                          }
                          alt={user.username || "User"}
                          width={24}
                          height={24}
                          className="size-7 rounded border border-light-4 object-cover"
                        />
                      ))}
                  </div>

                  <div className="text-sm font-semibold text-light-1">
                    {usersWithSlots
                      .filter((u) => (u.seat < 3 ? 0 : 1) === teamIndex)
                      .map((u) =>
                        !u.username
                          ? "Empty"
                          : u.username === me?.username
                            ? "You"
                            : u.username !== "Bot"
                              ? u.username
                              : botToName(u.seat),
                      )
                      .join(", ")}{" "}
                  </div>
                </div>
                <div className=""></div>
              </div>

              {!collapsed[teamIndex] && (
                <>
                  <div
                    className={cn(
                      "grid md:gap-1 w-full gap-1",
                      DROP_COLUMNS[battle.userMode],
                    )}
                  >
                    {usersWithSlots
                      .filter((u) => (u.seat < 3 ? 0 : 1) === teamIndex)
                      .map((user) => (
                        <PlayerStats
                          key={`player-stats-${user.id}`}
                          user={user}
                          playerMode={battle.userMode}
                          seat={user.seat}
                          amount={getPlayerAmountWon(user.id)}
                        />
                      ))}
                  </div>

                  <div
                    className={cn(
                      "grid md:gap-1 w-full gap-1 overflow-y-auto max-h-[470px]",
                      DROP_COLUMNS[battle.userMode],
                    )}
                  >
                    {usersWithSlots
                      .filter((u) => (u.seat < 3 ? 0 : 1) === teamIndex)
                      .map((user) => (
                        <div key={`drops-${user.id}`} className="w-full">
                          <Drops
                            key={`player-${user.seat}-${user.id}`}
                            drops={filledDrops[user.seat]}
                            currentState={battle.state}
                            playerMode={battle.userMode}
                            totalRounds={totalRounds || 0}
                            lastRoundId={activeRound - 1}
                          />
                        </div>
                      ))}
                  </div>
                </>
              )}
            </div>
          ))}
        </>
      )}
    </div>
  );
}
