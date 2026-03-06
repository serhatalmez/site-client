"use client";

import { useQuery } from "@tanstack/react-query";
import Image from "next/image";
import { useParams } from "next/navigation";
import React, { useCallback, useEffect, useMemo, useState } from "react";
import { useShallow } from "zustand/react/shallow";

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
import { cn } from "@/lib/utils";
import botToName from "@/utils/bot-to-name";
import { getPriceColorKey } from "@/utils/price-to-color";

import { CoinDisplayer } from "@/components/coin-displayer";
import { SpinnerOverlay } from "@/components/new-spinner/spinner-overlay";
import GameSpinner from "@/components/new-spinner/unified-game-spinner";
import { Tabs } from "@/components/tabs";
import { useDeviceSize } from "@/features/app/hooks/useMobile";
import Coin from "@/icons/coin.svg";
import { AnimatePresence, motion } from "framer-motion";
import { shouldUseGoldItem } from "../../lib/spinner";
import getRoundTiming from "../../utils/get-round-timing";
import { BattleHeader } from "./battle-header";
import { PlayerGrid } from "./player-grid";
import BattleFinished from "./screens/battle-finished";
import Countdown from "./screens/countdown";
import { GameTie } from "./screens/og-post-game";
import PreparingState from "./screens/preparing-state";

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

  const [isFetching, setIsFetching] = useState<boolean>(false);

  const {
    data: battleData,
    // isFetching,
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
  const [currentScreen, setCurrentScreen] = useState<
    "preparing" | "countdown" | "tie" | "finished" | null
  >(null);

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

  const isTeamMode = useMemo(() => {
    return (
      battle?.userMode === BattlePlayerMode.TWO_V_TWO ||
      battle?.userMode === BattlePlayerMode.THREE_V_THREE
    );
  }, [battle?.userMode]);

  const teamUsers = useMemo(() => {
    if (!isTeamMode) return { team1: [], team2: [] };

    const teamSize = battle?.userMode === BattlePlayerMode.TWO_V_TWO ? 2 : 3;

    return {
      team1: usersWithSlots.filter((user) => user.seat < teamSize),
      team2: usersWithSlots.filter((user) => user.seat >= teamSize),
    };
  }, [isTeamMode, usersWithSlots, battle?.userMode]);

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
          userDrops.reduce((userTotal, drop, index) => {
            const isPastRound =
              battle.state === BattleStates.PLAYING &&
              activeRound - 1 !== index;

            const shouldShow =
              battle.state === BattleStates.FINISHED || isPastRound;

            if (!drop || !shouldShow) return userTotal;
            return userTotal + drop.price;
          }, 0)
        );
      }, 0) || 0
    );
  }, [battle?.users, filledDrops]);

  const totalInvertedWinnings = useMemo(() => {
    return (
      battle?.users.reduce((total, user) => {
        const userDrops = filledDrops[user.seat];
        if (!userDrops) return total;
        return (
          total +
          1 /
            userDrops.reduce((userTotal, drop, index) => {
              const isPastRound =
                battle.state === BattleStates.PLAYING &&
                activeRound - 1 !== index;

              const shouldShow =
                battle.state === BattleStates.FINISHED || isPastRound;

              if (!drop || !shouldShow) return userTotal;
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

      return shouldUseGoldItem(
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
        return (1 / userTotal / totalInvertedWinnings) * 100;
      } else {
        // For normal mode, calculate based on direct values
        return (userTotal / totalWinnings) * 100;
      }
    },
    [battle, filledDrops, totalWinnings, totalInvertedWinnings],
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

  useEffect(() => {
    if (!battle) {
      setCurrentScreen(null);
      return;
    }

    if (battle.state === BattleStates.PREPARING) {
      setCurrentScreen("preparing");
    } else if (battle.state === BattleStates.COUNTDOWN) {
      setCurrentScreen("countdown");
    } else if (isTie && battle.state !== BattleStates.FINISHED) {
      setCurrentScreen("tie");
    } else if (battle.state === BattleStates.FINISHED) {
      setCurrentScreen("finished");
    } else {
      setCurrentScreen(null);
    }
  }, [battle, isTie]);

  return (
    <div className="relative flex size-full flex-col items-center gap-2">
      {/* header */}
      <BattleHeader
        battle={battle || undefined}
        isLoading={isFetching}
        flatCases={flatCases as CaseWithSkinsInterface[]}
        currentRound={activeRound - 1}
        totalRounds={totalRounds || 0}
      />

      {/* main game */}
      <SpinnerOverlay
        variant={variant}
        twoRows={isTwoRows}
        vertical
        loading={isFetching}
        hideSeparators={
          !(
            (battle?.state === BattleStates.PLAYING && !isTie) ||
            battle?.state === BattleStates.PREPARING
          )
        }
        isSpinning={battle?.state === BattleStates.PLAYING && !isTie}
        overlay={
          !isFetching &&
          battle && (
            <>
              <AnimatePresence>
                {battle.state === BattleStates.PLAYING && !isTie && (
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
                    className="absolute z-30 inline-flex w-full items-center justify-center gap-2 pt-3 text-center text-xs font-semibold text-light-4"
                  >
                    <span className="font-medium">{currentCase?.name}</span>
                    <CoinDisplayer
                      amount={currentCase?.price || 0}
                      size={"sm"}
                    />
                  </motion.p>
                )}
              </AnimatePresence>
              <AnimatePresence mode="popLayout">
                {currentScreen === "countdown" && (
                  <motion.div
                    key="countdown"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="size-full"
                  >
                    <Countdown
                      eosBlockId={battle.eosBlockId}
                      publicSeed={battle.publicSeed}
                      countFrom={3}
                    />
                  </motion.div>
                )}

                {currentScreen === "tie" && battle.winners && (
                  <motion.div
                    key="tie"
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.9 }}
                    transition={{ duration: 0.3 }}
                  >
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
                  </motion.div>
                )}

                {currentScreen === "finished" && (
                  <motion.div
                    key="finished"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="size-full"
                  >
                    <BattleFinished
                      battle={battle}
                      currentState={battle.state}
                      handleReplayBattle={handleReplayBattle}
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </>
          )
        }
      >
        {!isFetching &&
          battle &&
          usersWithSlots.map((user) => (
            <React.Fragment key={user.id}>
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

              {currentScreen === "preparing" && (
                <motion.div
                  key={`preparing-state-${user.id}`}
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3 }}
                  className="size-full"
                >
                  <PreparingState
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
                </motion.div>
              )}
            </React.Fragment>
          ))}
      </SpinnerOverlay>

      {/* Mobile Team Tabs for 2v2 and 3v3 */}
      {isTeamMode && isMobile && !isFetching && battle ? (
        <Tabs
          tabs={[
            {
              name: `Team ${teamUsers.team1[0]?.isEmpty ? "1" : teamUsers.team1[0]?.isBot ? botToName(teamUsers.team1[0]?.seat) : teamUsers.team1[0]?.username || "1"}`,
              content: (
                <PlayerGrid
                  users={teamUsers.team1}
                  battle={battle}
                  filledDrops={filledDrops}
                  totalRounds={totalRounds || 0}
                  activeRound={activeRound}
                  getPlayerAmountWon={getPlayerAmountWon}
                  isMobileTeamView
                />
              ),
            },
            {
              name: `Team ${teamUsers.team2[0]?.isEmpty ? "2" : teamUsers.team2[0]?.isBot ? botToName(teamUsers.team2[0]?.seat) : teamUsers.team2[0]?.username || "2"}`,
              content: (
                <PlayerGrid
                  users={teamUsers.team2}
                  battle={battle}
                  filledDrops={filledDrops}
                  totalRounds={totalRounds || 0}
                  activeRound={activeRound}
                  getPlayerAmountWon={getPlayerAmountWon}
                  isMobileTeamView
                />
              ),
            },
          ]}
          buttonClassName="max-w-[50%] flex-1 [&>span]:max-w-28! [&>span]:truncate"
          containerClassName="w-full"
          tabsClassName="w-full"
        />
      ) : (
        !isFetching &&
        battle && (
          <div
            className={cn(
              "grid w-full gap-2.5",
              battle.userMode === BattlePlayerMode.TWO_V_TWO &&
                "gap-0.5 md:flex",
              battle.userMode === BattlePlayerMode.THREE_V_THREE &&
                "gap-0.5 md:flex",
              battle.userMode !== BattlePlayerMode.TWO_V_TWO &&
                DROP_COLUMNS[battle.userMode],
            )}
          >
            {usersWithSlots.map((user) => (
              <PlayerGrid
                key={user.id}
                users={[user]}
                battle={battle}
                filledDrops={filledDrops}
                totalRounds={totalRounds || 0}
                activeRound={activeRound}
                getPlayerAmountWon={getPlayerAmountWon}
              />
            ))}
          </div>
        )
      )}
    </div>
  );
}
