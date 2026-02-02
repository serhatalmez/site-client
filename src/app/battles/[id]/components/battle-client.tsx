/* eslint-disable no-console */
"use client";

import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { useParams } from "next/navigation";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import Drops from "@/app/battles/[id]/components/item-cards/drops";
import { CaseSpinner } from "@/components/case-spinner";
import { socket } from "@/config/socket";
import { ERoomType } from "@/features/app/constants/rooms";
import { SOUND_KEYS } from "@/features/app/constants/sounds";
import { useAppStore } from "@/features/app/store";
import {
  BattleMode,
  BattlePlayerMode,
  BattleSlots,
  BattleStates,
} from "@/features/battles/constants";
import { getBattleWithId } from "@/features/battles/domain";
import type {
  CaseBattleInterface,
  CaseSkinInterface,
  CaseWithSkinsInterface,
  DetailedBattleUserInterface,
} from "@/features/battles/types";
import { soundManager } from "@/features/sound/sound-manager";
import { useSocket } from "@/hooks/useSocket";
import ChevronUp from "@/icons/arrow_up.svg";
import BattleDivider from "@/icons/battle_divider.svg";
import BattleDividerHorizontal from "@/icons/battle_divider_horizontal.svg";
import BattleDividerMobile from "@/icons/battle_divider_mobile.svg";
import VersusMobile from "@/icons/versus-mobile.svg";
import Versus from "@/icons/versus.svg";
import { cn } from "@/lib/utils";
import botToName from "@/utils/bot-to-name";
import { getPriceColorKey } from "@/utils/price-to-color";

import { SpinnerOverlay } from "@/components/new-spinner/spinner-overlay";
import GameSpinner from "@/components/new-spinner/unified-game-spinner";
import { useDeviceSize } from "@/features/app/hooks/useMobile";
import getRoundTiming from "../../utils/get-round-timing";
import { BattleHeader } from "./battle-header";
import PlayerStats from "./player-stats/player-stats";
import BattleFinished from "./screens/battle-finished";
import OverlayContainer from "./screens/container";
import Countdown from "./screens/countdown";
import { GameTie } from "./screens/og-post-game";
import PreparingState from "./screens/preparing-state";
import Spinner from "./spinner";
import { shouldUseGoldItem } from "../../lib/spinner";
import Coin from "@/icons/coin.svg";
import { AnimatePresence, motion } from "framer-motion";

const DROP_COLUMNS = {
  [BattlePlayerMode.ONE_V_ONE]: "md:grid-cols-2 grid-cols-2",
  [BattlePlayerMode.ONE_V_ONE_V_ONE]: "md:grid-cols-3 grid-cols-3",
  [BattlePlayerMode.TWO_V_TWO]: "md:grid-cols-4 grid-cols-4",
  [BattlePlayerMode.ONE_V_ONE_V_ONE_V_ONE]: "md:grid-cols-4 grid-cols-4",
  [BattlePlayerMode.THREE_V_THREE]: "grid-cols-3 md:grid-cols-6",
};

export default function BattleClient() {
  const { id } = useParams<{ id: string }>();

  const { me, serverInfo } = useAppStore(
    useShallow((state) => ({
      me: state.me,
      serverInfo: state.serverInfo,
    })),
  );

  const { isMobile } = useDeviceSize();

  const [battle, setBattle] = useState<CaseBattleInterface | null>(null);
  const [collapsed, setCollapsed] = useState<boolean[]>([false, false]);

  const {
    data: battleData,
    isFetching,
    isSuccess: isBattleSuccess,
    refetch: refetchBattle,
  } = useQuery({
    queryKey: ["battle", id],
    queryFn: ({ queryKey }) => getBattleWithId({ id: queryKey[1] as string }),
    refetchOnWindowFocus: false,
    refetchOnReconnect: false,
    enabled: false, // Disable automatic fetching
    refetchOnMount: false,
    refetchInterval: 10000, // Refetch every 10 seconds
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

  const [usersWithSlots, setUsersWithSlots] = useState<
    DetailedBattleUserInterface[]
  >([]);

  const slots = useMemo(() => {
    return BattleSlots[battle?.userMode || BattlePlayerMode.ONE_V_ONE];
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
    if (battle?.userMode === BattlePlayerMode.THREE_V_THREE) {
      return true;
    }

    return false;
  }, [battle?.userMode]);

  const variant = useMemo(() => {
    if (battle?.battleMode === BattleMode.GROUP) {
      return "group";
    }

    if (
      battle?.userMode === BattlePlayerMode.TWO_V_TWO ||
      battle?.userMode === BattlePlayerMode.THREE_V_THREE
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
            console.log(
              "[REFETCH Battle] Item not found for dropId:",
              dropId,
              "in case:",
              currentCase,
            );
            refetchBattle();
            const lowestValueItem = currentCase.skins.reduce((prev, curr) => {
              if (!prev) return curr;
              return curr.price < prev.price ? curr : prev;
            }, currentCase.skins[0]);
            console.log(
              "[REFETCH Battle] Assigning lowest value item to prevent crash:",
              lowestValueItem.name,
            );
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

        return userDrops.flat();
      });

    return finalDrops;
  }, [battle, flatCases]);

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

  const anyGoldenSpin = useMemo(() => {
    if (!filledDrops || filledDrops.some((drops) => drops.length === 0))
      return false;

    return filledDrops.some((userDrops) => {
      if (!filledDrops || !currentCase?.price) return false;

      shouldUseGoldItem(
        userDrops[userDrops.length - 1],
        currentCase?.price || 0,
      );
    });
  }, [filledDrops, currentCase?.price]);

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

  const handleReplayBattle = useCallback(() => {
    if (!battle) return;
    let replayIsTie = false;

    if (isTie || battle.battleMode === BattleMode.JACKPOT) {
      replayIsTie = true;
      setIsTie(false);
    }

    const battleBeforeReplay = battle;
    const usersBeforeReplay = battle.users as DetailedBattleUserInterface[];

    const roundDropsFromUserIndex = (userIndex: number, round: number) => {
      return usersBeforeReplay[userIndex]?.drops.slice(0, round) || [];
    };

    if (serverInfo?.caseTimings === undefined) return;
    if (totalRounds === undefined) return;

    // filledDrops user indexe gore rounda bakiyor, burada rounda gore droplari birlestiriyorum
    const roundDrops = Array.from(
      { length: totalRounds || 0 },
      (_, roundIndex) => filledDrops.map((userDrops) => userDrops[roundIndex]),
    );

    // cases have .amount, need to expand to each round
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
      roundDrops,
      totalRounds || 0,
      serverInfo?.caseTimings,
      roundCases.flat(),
    );

    setBattle((prev) => ({
      ...prev!,
      state: BattleStates.PLAYING,
      activeRound: 1,
      users: prev!.users.map((user) => ({
        ...user,
        drops: roundDropsFromUserIndex(user.seat, 1),
      })),
    }));

    let currentRound = 1;

    const scheduleNextRound = () => {
      if (currentRound > totalRounds) return;

      setTimeout(
        () => {
          setBattle((prev) => {
            if (!prev) return prev;
            if ((prev.activeRound || 0) >= (totalRounds || 0)) {
              if (replayIsTie) {
                setIsTie(true);
                setTimeout(
                  () => {
                    setIsTie(false);
                    setBattle((prev) => ({
                      ...prev!,
                      state: BattleStates.FINISHED,
                      activeRound: -1,
                      users: usersBeforeReplay,
                    }));
                  },
                  (serverInfo?.caseTimings?.POST_GAME_SPIN || 5000) +
                    (serverInfo?.caseTimings?.POST_GAME_DELAY || 3500),
                );
              } else {
                return battleBeforeReplay;
              }
              return prev;
            }

            return {
              ...prev,
              activeRound: (prev.activeRound || 0) + 1,
              users: prev.users.map((user) => ({
                ...user,
                drops: roundDropsFromUserIndex(
                  user.seat,
                  (prev.activeRound || 0) + 1,
                ),
              })),
            };
          });

          currentRound++;
          if (currentRound <= totalRounds) {
            scheduleNextRound();
          }
        },
        roundTimings[currentRound - 1] === undefined
          ? 8000
          : roundTimings[currentRound - 1].duration,
      );
    };

    scheduleNextRound();
  }, [battle, totalRounds, filledDrops, serverInfo?.caseTimings, isTie]);

  function getPlayerAmountWon(playerId: string): {
    amount: number;
    type: "coins" | "percentage";
  } {
    if (battle?.battleMode === BattleMode.JACKPOT) {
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
      if (roundData.id !== battle?.id) return;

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
      if (roundData.id !== battle?.id) return;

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
      if (updatedBattle.id !== battle?.id) return;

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

  return (
    <div className="relative flex size-full flex-col items-center gap-2">
      {/* header */}

      <BattleHeader
        battle={battle}
        flatCases={flatCases as CaseWithSkinsInterface[]}
        currentRound={activeRound - 1}
        totalRounds={totalRounds || 0}
      />

      {/* main game */}
      <SpinnerOverlay
        variant={variant}
        twoRows={isTwoRows}
        vertical
        // showSeparate={
        //   (battle.state === BattleStates.PLAYING && !isTie) ||
        //   battle.state === BattleStates.PREPARING
        // }
        isSpinning={battle.state === BattleStates.PLAYING && !isTie}
        overlay={
          <>
            <BattleFinished
              battle={battle}
              currentState={battle.state}
              handleReplayBattle={handleReplayBattle}
            />
            <AnimatePresence>
              {battle.state === BattleStates.PLAYING && (
                <motion.p
                  key={`current-case-${currentCase?.id}-${activeRound}`}
                  initial={{ opacity: 0, y: -20, scale: 0.8 }}
                  animate={{
                    opacity: 1,
                    y: 0,
                    scale: 1,
                    transitionDelay: activeRound === 1 ? 0 : 1,
                  }}
                  exit={{ opacity: 0, y: -20, scale: 0.8 }}
                  transition={{
                    duration: 0.5,
                  }}
                  className="absolute text-center w-full pt-2 text-light-3 inline-flex items-center justify-center gap-2 text-sm font-semibold z-30"
                >
                  <span className="font-medium">{currentCase?.name}</span>
                  <span className="inline-flex items-center text-white font-semibold">
                    <Coin className="size-3 mr-1" />
                    {currentCase?.price.toLocaleString()}
                  </span>
                </motion.p>
              )}
            </AnimatePresence>

            {battle.state !== BattleStates.FINISHED &&
              !isTie &&
              usersWithSlots.slice(0, -1).map((_, index) => {
                const isEven = index % 2 === 0;
                const isThird = index !== 2;
                const isTeamMode =
                  (isEven && battle.userMode === BattlePlayerMode.TWO_V_TWO) ||
                  battle.battleMode === BattleMode.GROUP;

                let DesktopIcon = BattleDivider;
                let MobileIcon = BattleDividerMobile;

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

            <OverlayContainer className="absolute z-30 flex size-full flex-wrap items-center justify-center">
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
                    users={battle.users.map((user) => ({
                      ...user,
                      repeatCount: 1,
                      isWinner: false,
                    }))}
                    mode={battle.userMode}
                    winners={battle.winners.winningTeamUsers}
                    seed={battle.serverSeed + battle.eosBlockId}
                    userChances={usersWithSlots.map((user) => ({
                      id: user.id,
                      chance: calculateWinningPercentage(user.id),
                    }))}
                    isJackpot={battle.battleMode === BattleMode.JACKPOT}
                  />
                )}
            </OverlayContainer>
          </>
        }
      >
        {usersWithSlots.map((user) => (
          <>
            {battle.state === BattleStates.PLAYING && !isTie && (
              <GameSpinner
                key={`spinner-${user.id}-${user.isBot ? "bot" : "user"}`}
                state={{
                  isGoldenSpin: battle.isGoldenSpin,
                  isFastSpin: battle.isFastSpin,
                  round: activeRound,
                  drop: filledDrops[user.seat][activeRound - 1],
                }}
                waitForOtherGold={anyGoldenSpin}
                seat={user.seat}
                crate={currentCase as CaseWithSkinsInterface}
                orientation={"vertical"}
                gameMode="battle"
              />
            )}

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
          </>
        ))}
      </SpinnerOverlay>

      {/* player stats */}
      {battle.userMode === BattlePlayerMode.THREE_V_THREE && isMobile ? (
        <>
          {[0, 1].map((teamIndex) => (
            <div
              key={`team-${teamIndex}`}
              className="flex w-full flex-col gap-2.5"
            >
              <div
                className="mt-0.5 flex w-full cursor-pointer items-center justify-between gap-2.5 rounded-lg bg-dark-1 p-3"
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

                  {/* pfps */}
                  <div className="flex -space-x-1.5">
                    {usersWithSlots
                      .filter((u) => u.seat < 3 === (teamIndex === 0))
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

                  {/* usernames */}
                  <div className="text-sm font-semibold text-light-1">
                    {usersWithSlots
                      .filter((u) => u.seat < 3 === (teamIndex === 0))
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
              </div>

              {!collapsed[teamIndex] && (
                <>
                  {/* team stats */}
                  <div
                    className={cn(
                      "grid md:w-full gap-px",
                      DROP_COLUMNS[battle.userMode],
                    )}
                  >
                    {usersWithSlots
                      .filter((u) => u.seat < 3 === (teamIndex === 0))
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

                  {/* team drops */}
                  <div
                    className={cn(
                      "grid w-full overflow-y-auto max-h-[470px]",
                      DROP_COLUMNS[battle.userMode],
                    )}
                  >
                    {usersWithSlots
                      .filter((u) => u.seat < 3 === (teamIndex === 0))
                      .map((user) => (
                        <div key={`drops-${user.id}`} className="w-full">
                          <Drops
                            key={`player-${user.seat}}-${user.id}`}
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
      ) : (
        <>
          <div
            className={cn(
              "grid w-full gap-2.5",
              battle.userMode === BattlePlayerMode.TWO_V_TWO && "gap-px flex",
              battle.userMode === BattlePlayerMode.THREE_V_THREE &&
                "gap-px flex",
              battle.userMode !== BattlePlayerMode.TWO_V_TWO &&
                DROP_COLUMNS[battle.userMode],
            )}
          >
            {usersWithSlots.map((user, index) => (
              <PlayerStats
                key={`player-stats-${user.id}`}
                user={user}
                playerMode={battle.userMode}
                seat={user.seat}
                amount={getPlayerAmountWon(user.id)}
                className={cn(
                  battle.userMode === BattlePlayerMode.TWO_V_TWO && "flex-1",
                  battle.userMode === BattlePlayerMode.THREE_V_THREE &&
                    "flex-1",
                  battle.userMode === BattlePlayerMode.TWO_V_TWO &&
                    user.seat === 1 &&
                    "mr-[10px]",
                  battle.userMode === BattlePlayerMode.THREE_V_THREE &&
                    user.seat === 2 &&
                    "mr-[8px]",
                )}
              />
            ))}
          </div>

          {/* drops */}
          <div
            className={cn(
              "grid md:gap-2 w-full gap-2 overflow-y-auto max-h-[470px]",
              DROP_COLUMNS[battle.userMode],
              battle.userMode === BattlePlayerMode.THREE_V_THREE &&
                "grid-cols-6 md:gap-2",
            )}
          >
            {usersWithSlots.map((user) => (
              <div key={`drops-${user.id}`} className={cn("w-full")}>
                <Drops
                  key={`player-${user.seat}}-${user.id}`}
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
  );
}
