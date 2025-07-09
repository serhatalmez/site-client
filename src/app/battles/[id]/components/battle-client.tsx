/* eslint-disable no-console */
"use client";

import React, {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import { useShallow } from "zustand/react/shallow";

import Drops from "@/app/battles/[id]/components/item-cards/drops";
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
import Arrow from "@/icons/arrow.svg";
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

interface IGameInfo {
  id: number;
  string_id: string;
}

export default function BattleClient({ id, initialData }: BattleProps) {
  const { me, serverInfo } = useAppStore(
    useShallow((state) => ({
      me: state.me,
      serverInfo: state.serverInfo,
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

  const [roundEndedId, setRoundEndedId] = useState<number>(0);
  const [isPostGame, setIsPostGame] = useState<boolean>(false);
  const [isTie, setIsTie] = useState<boolean>(false);

  const playerModeRef = useRef<EBattlePlayerMode>(EBattlePlayerMode.ONE_V_ONE);
  const isGoldenSpinBattleRef = useRef<boolean>(false);
  const isFastSpinBattleRef = useRef<boolean>(false);
  const isCursedModeBattleRef = useRef<boolean>(false);
  const isPrivateBattleRef = useRef<boolean>(false);
  const gameInfoRef = useRef<IGameInfo | null>(null);
  const battleModeRef = useRef<EBattleMode>(EBattleMode.NORMAL);
  const battleJoinCostRef = useRef<number>(0);
  const battleServerSeedRef = useRef<string>("");

  const [shouldPlayTieBreaker, setShouldPlayTieBreaker] = useState(false);

  const [currentBattleState, setCurrentBattleState] = useState<BattleStates>(
    BattleStates.PREPARING,
  );

  const [currentCase, setCurrentCase] = useState<CaseWithSkinsInterface | null>(
    null,
  );

  const [eosBlockId, setEosBlockId] = useState<number | undefined>(undefined);
  const [publicSeed, setPublicSeed] = useState<string | undefined>(undefined);
  const [isInitialized, setIsInitialized] = useState<boolean>(false);

  const [localClientId, setLocalClientId] = useState<string>("");

  const [usersWithSlots, setUsersWithSlots] = useState<
    DetailedBattleUserInterface[]
  >([]);

  const needsSyncRef = useRef<boolean>(true);
  const joinedOnRoundRef = useRef<number>(-1);

  const battleCreatedAtRef = useRef<string>("");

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

  useEffect(() => {
    if (!initialData || currentBattleState === BattleStates.FINISHED) {
      const syncingText = document.getElementById("csg-battles-syncing-text");

      if (syncingText) {
        syncingText.style.visibility = "hidden";
      }
      return;
    }

    const syncingText = document.getElementById("csg-battles-syncing-text");

    if (syncingText) {
      syncingText.style.visibility = "visible";
    }

    const initData = initialData.activeRound || -1;
    const isMidGame = initData > 0;

    needsSyncRef.current = isMidGame;

    if (syncingText) {
      syncingText.style.visibility = isMidGame ? "visible" : "hidden";
    }

    if (isMidGame) {
      joinedOnRoundRef.current = initData;
    }
  }, [initialData, currentBattleState, id]);

  useEffect(() => {
    if (needsSyncRef.current && roundEndedId >= joinedOnRoundRef.current) {
      const syncingText = document.getElementById("csg-battles-syncing-text");

      if (syncingText) {
        syncingText.style.visibility = "hidden";
        needsSyncRef.current = false;
      }
    }
  }, [roundEndedId]);

  useEffect(() => {
    if (!me) return;
    setLocalClientId(me.id);
  }, [me]);

  useEffect(() => {
    if (!initialData) return;

    if (isInitialized || battle !== undefined) return;

    setBattle(initialData);
  }, [initialData]);

  useEffect(() => {
    if (!battle) return;

    if (!eosBlockId) {
      setEosBlockId(battle.eosBlockId || undefined);
    }
    if (!publicSeed) {
      setPublicSeed(battle.publicSeed || undefined);
    }
  }, [battle]);

  useEffect(() => {
    if (!battle) return;

    if (isInitialized) return;

    const gameId = initialData.gameId;
    const gameStringId = initialData.id;

    const battleMode = initialData.battleMode || EBattleMode.NORMAL;

    const isCrazyBattle = initialData.isCrazy;
    const isFastSpinBattle = initialData.isFastSpin;
    const isGoldenSpinBattle = initialData.isGoldenSpin;
    const isPrivateBattle = initialData.isPrivate;
    const joinCost = initialData.joinCost;
    const serverSeed = initialData.serverSeed;
    const createdAtTimestamp = initialData.createdAt;

    const playerMode =
      playerModeRef.current ||
      initialData.userMode ||
      EBattlePlayerMode.ONE_V_ONE;

    gameInfoRef.current = {
      id: gameId,
      string_id: gameStringId,
    };

    battleModeRef.current = battleMode;
    isFastSpinBattleRef.current = isFastSpinBattle;
    isGoldenSpinBattleRef.current = isGoldenSpinBattle;
    playerModeRef.current = playerMode;
    isCursedModeBattleRef.current = isCrazyBattle;
    isPrivateBattleRef.current = isPrivateBattle;
    battleJoinCostRef.current = joinCost;
    battleServerSeedRef.current = serverSeed;
    battleCreatedAtRef.current = createdAtTimestamp;

    setIsTie(false);
    // setIsCursedMode(isCrazyBattle);
    setIsInitialized(true);

    // clean up on unmount
    return () => {
      gameInfoRef.current = null;
      battleModeRef.current = EBattleMode.NORMAL;
      isFastSpinBattleRef.current = false;
      isGoldenSpinBattleRef.current = false;
      isCursedModeBattleRef.current = false;
      isPrivateBattleRef.current = false;
      playerModeRef.current = EBattlePlayerMode.ONE_V_ONE;
      battleJoinCostRef.current = 0;
      battleServerSeedRef.current = "";

      joinedOnRoundRef.current = -1;

      setCurrentBattleState(BattleStates.PREPARING);

      setIsInitialized(false);
    };
  }, []);

  useEffect(() => {
    if (!battle) return;

    const battleState = battle.state;

    if (currentBattleState === battleState) return;

    setCurrentBattleState(battleState);
  }, [battle]);

  const slots = BattleSlots[battle.userMode || EBattlePlayerMode.ONE_V_ONE];

  const isJackPotPostBattle = useMemo(() => {
    if (!battle) return false;

    if (isPostGame) return true;

    const isJackpotOver =
      battle.battleMode === EBattleMode.JACKPOT &&
      battle.state === BattleStates.FINISHED;

    return isJackpotOver;
  }, [battle, isPostGame]);

  const totalRoundsRef = useRef<number>(
    initialData.cases.reduce((acc, curr) => acc + (curr.amount || 0), 0),
  );

  const [currentRound, setCurrentRound] = useState<number>(0);

  useEffect(() => {
    if (!battle) {
      setCurrentRound(0);
      return;
    }

    setCurrentRound((battle.activeRound ?? 0) - 1);
  }, [battle]);

  const flatCases = battle.cases.reduce<CaseWithSkinsInterface[]>(
    (acc, caseItem) => {
      return acc.concat(Array(caseItem.amount || 1).fill(caseItem));
    },
    [],
  );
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
  }, [battle, currentCase]);

  useEffect(() => {
    let caseIndex = 0;
    let roundsPassed = 0;

    for (const c of battle.cases || []) {
      const amount = c.amount || 1;
      if (roundsPassed + amount > Math.max(0, (battle.activeRound ?? 0) - 1))
        break;
      roundsPassed += amount;
      caseIndex++;
    }

    setCurrentCase(battle.cases[caseIndex] || null);
  }, [battle]);

  const [totalWinnings, setTotalWinnings] = useState(0);

  useEffect(() => {
    if (!battle || !filledDrops) {
      setTotalWinnings(0);
      return;
    }

    const total = battle.users.reduce((total, user) => {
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

    setTotalWinnings(total);
  }, [battle, filledDrops]);

  const calculateWinningPercentage = useCallback(
    (userId: string) => {
      if (!battle || !filledDrops || totalWinnings === 0) return 0;

      const user = battle.users.find((user) => user.id === userId);
      if (!user) return 0;

      const userDrops = filledDrops[user.seat];
      if (!userDrops) return 0;

      const userTotal = userDrops.reduce((total, drop) => {
        if (!drop) return total;
        return total + drop.price;
      }, 0);

      const isCursedMode = isCursedModeBattleRef.current;

      if (isCursedMode) {
        // For cursed mode, calculate based on inverted values (1 / totalValue)
        const totalInvertedScore = Object.values(filledDrops).reduce(
          (acc, drops) => {
            if (!drops) return acc;
            const playerTotal = drops.reduce((total, drop) => {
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

      return userDrops.reduce((total, drop) => {
        if (!drop) return 0;
        return total + drop.price;
      }, 0);
    },
    [battle, filledDrops],
  );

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

      const newRound = roundData.activeRound;

      if (newRound !== currentRound + 1) {
        // const duration = isFastSpinRef.current ? 4650 : 9250;
        // playSpinnerSound({ roundDuration: duration });
        // soundManager.play(SOUND_KEYS.SPIN_SUBTLE);
      }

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

      setRoundEndedId(roundData.activeRound);
    },
  });

  useSocket({
    event: "game:battles:post_game",
    handler: (updatedBattle: CaseBattleInterface) => {
      if (updatedBattle.id !== id) return;

      if (updatedBattle.isTie) {
        setIsPostGame(updatedBattle.isTie);
      }

      setBattle((prev) => ({
        ...prev!,
        ...updatedBattle,
        spin: false,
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
    if (!battle) return;

    if (currentBattleState !== BattleStates.PREPARING) return;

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
  }, [battle, slots, currentBattleState]);

  const hasPlayers = useMemo(() => {
    if (!battle || !battle.users) return false;
    const players = battle.users;
    return players.length > 1;
  }, [usersWithSlots]);

  useEffect(() => {
    if (isPostGame || isTie) {
      setShouldPlayTieBreaker(true);
    }
  }, [isPostGame, isTie]);

  const hudColorRef = useRef<string>(
    `
    bg-[linear-gradient(90deg,_#71E42A_0px,_transparent_50px,_transparent_calc(100%-50px),_#71E42A_100%)] 
    md:bg-[linear-gradient(90deg,_#71E42A_0px,_transparent_150px,_transparent_calc(100%-150px),_#71E42A_100%)]
    `,
  );

  const selectorColorRef = useRef<string>("text-green-2");
  const gridColumnsStyleRef = useRef<string>("md:grid-cols-2 grid-cols-2");

  useEffect(() => {
    if (
      isCursedModeBattleRef.current &&
      currentBattleState === BattleStates.PLAYING
    ) {
      hudColorRef.current = `
        bg-[linear-gradient(90deg,_#FF4D4D_0px,_transparent_50px,_transparent_calc(100%-50px),_#FF4D4D_100%)] 
        md:bg-[linear-gradient(90deg,_#FF4D4D_0px,_transparent_150px,_transparent_calc(100%-150px),_#FF4D4D_100%)]
        `;

      selectorColorRef.current = "text-[#FF4D4D]";

      return;
    }

    let hud = ``;
    let selector = ``;
    switch (currentBattleState) {
      case BattleStates.PLAYING:
        hud = `
        bg-[linear-gradient(90deg,_#71E42A_0px,_transparent_50px,_transparent_calc(100%-50px),_#71E42A_100%)] 
        md:bg-[linear-gradient(90deg,_#71E42A_0px,_transparent_150px,_transparent_calc(100%-150px),_#71E42A_100%)]
        `;
        selector = `text-[#71E42A]`;
        break;
      case BattleStates.PREPARING:
        hud = `
        bg-[linear-gradient(90deg,_#E4A50C_0px,_transparent_50px,_transparent_calc(100%-50px),_#E4A50C_100%)] 
        md:bg-[linear-gradient(90deg,_#E4A50C_0px,_transparent_150px,_transparent_calc(100%-150px),_#E4A50C_100%)]
        `;
        selector = `text-[#E4A50C]`;
        break;
      default:
        hud = `
        bg-[linear-gradient(90deg,_#71E42A_0px,_transparent_50px,_transparent_calc(100%-50px),_#71E42A_100%)] 
        md:bg-[linear-gradient(90deg,_#71E42A_0px,_transparent_150px,_transparent_calc(100%-150px),_#71E42A_100%)]
        `;
        selector = `text-[#71E42A]`;
    }

    hudColorRef.current = hud;
    selectorColorRef.current = selector;
  }, [currentBattleState]);

  useEffect(() => {
    const columns = {
      [EBattlePlayerMode.ONE_V_ONE]: "md:grid-cols-2 grid-cols-2",
      [EBattlePlayerMode.ONE_V_ONE_V_ONE]: "md:grid-cols-3 grid-cols-3",
      [EBattlePlayerMode.TWO_V_TWO]: "md:grid-cols-4 grid-cols-4",
      [EBattlePlayerMode.ONE_V_ONE_V_ONE_V_ONE]: "md:grid-cols-4 grid-cols-4",
    };

    gridColumnsStyleRef.current =
      columns[initialData.userMode || EBattlePlayerMode.ONE_V_ONE];
  }, []);

  const spinnerSeparatorRef = useRef<boolean>(false);

  useEffect(() => {
    const is2v2 = initialData.userMode === EBattlePlayerMode.TWO_V_TWO;

    spinnerSeparatorRef.current = is2v2 ? true : false;
  }, [usersWithSlots]);

  const isSelf = initialData.createdBy === localClientId;

  function getPlayerAmountWon(playerId: string): number {
    let won = 0;

    const isJackPotBattle = battleModeRef.current === EBattleMode.JACKPOT;

    switch (isJackPotBattle) {
      case true:
        won = calculateWinningPercentage(playerId);
        break;
      case false:
        won = calculateAmountWon(playerId);
        break;
    }
    return won;
  }

  if (!serverInfo) return null;

  return (
    <div className="relative flex size-full flex-col items-center gap-3 ">
      {/* header */}
      <div className="relative flex w-full flex-col items-center gap-3">
        <div className="relative z-10 mb-[101px] w-full md:mb-2">
          <BattleHeader
            isCrazyMode={isCursedModeBattleRef.current}
            battleMode={battleModeRef.current}
            isFastSpin={isFastSpinBattleRef.current}
            isGoldenSpin={isGoldenSpinBattleRef.current}
            isPrivate={isPrivateBattleRef.current}
            createdAt={battleCreatedAtRef.current}
            battleId={id}
            eosBlockId={eosBlockId}
            serverSeed={battleServerSeedRef.current}
            joinCost={battleJoinCostRef.current}
          />
        </div>
        <div className="absolute top-[128px] z-20 md:top-3">
          <BattleSubHeader
            flatCases={flatCases}
            currentRound={currentRound}
            totalRounds={totalRoundsRef.current}
            currentBattleState={currentBattleState}
          />
        </div>
      </div>

      {/* main game */}
      <div
        className={cn(
          "flex w-full md:h-[370px] h-[290px] items-center z-[13] justify-center rounded-[16px] p-[2px] relative",
          hudColorRef.current,
        )}
      >
        {!shouldPlayTieBreaker && (
          <>
            <Arrow className="absolute left-[-14px] z-[11] h-auto w-12 text-dark-4" />
            <Arrow className="absolute right-[-14px] z-[11] h-auto w-12 rotate-180 text-dark-4" />
            <Arrow
              className={cn(
                "absolute -left-[9px] z-[12] h-auto w-6",
                selectorColorRef.current,
              )}
            />
            <Arrow
              className={cn(
                "absolute -right-[9px] z-[12] h-auto w-6 rotate-180",
                selectorColorRef.current,
              )}
            />
          </>
        )}

        <div className="size-full rounded-[16px] bg-dark-4">
          <div
            className={cn(
              `main-battles-game-view mode-${slots} relative w-full h-[263px] md:h-[343px] flex flex-wrap items-center justify-center md:p-2 md:mb-4 p-1 z-10 mb-2`,
            )}
          >
            <div
              className="pointer-events-none absolute top-[40%] z-10 h-px w-full translate-y-[-50%] md:top-[50%]"
              id="csg-spinner-center-marker"
            />
            <div
              className="animate-flicker absolute bottom-0 z-10 flex w-full items-center justify-center pb-4 text-[8px] text-white md:text-sm"
              id="csg-battles-syncing-text"
            >
              syncing with next round...
            </div>
            <div className="relative flex h-[263px] w-full items-center justify-center rounded-lg border-[.15rem] border-light-5/50 bg-[linear-gradient(0deg,rgba(25,27,35,1)_0%,rgba(48,48,62,1)_50%,rgba(25,27,35,1)_100%)] md:h-[343px] md:w-full md:flex-row">
              {/* <div className="pointer-events-none absolute inset-0 z-[9999] rounded-md bg-[linear-gradient(0deg,rgba(0,0,0,0.2)_0%,rgba(255,255,255,0)_50%,rgba(0,0,0,0.2)_100%)]" /> */}

              {usersWithSlots.map((user) => (
                <div
                  className="pointer-events-none relative z-20 flex size-full items-center justify-center"
                  key={user.id}
                >
                  {currentBattleState === BattleStates.PLAYING &&
                    !isPostGame && (
                      <Spinner
                        key={`spinner-${user.id}-${user.isBot ? "bot" : "user"}`}
                        battle={battle}
                        user={user}
                        drops={filledDrops[user.seat]}
                        seat={user.seat}
                        currentRound={currentRound}
                        currentCase={currentCase}
                        currentBattleState={currentBattleState}
                        localClientId={localClientId}
                        serverInfo={serverInfo}
                        isGoldenSpinBattleRef={isGoldenSpinBattleRef}
                        isFastSpinBattleRef={isFastSpinBattleRef}
                      />
                    )}
                  {currentBattleState === BattleStates.PREPARING && (
                    <PreparingState
                      key={`preparing-state-${user.id}`}
                      battleId={id}
                      user={user}
                      isSelf={isSelf}
                      joinPrice={battleJoinCostRef.current}
                      hasPlayers={hasPlayers}
                      currentBattleState={currentBattleState}
                      className="pointer-events-auto"
                    />
                  )}
                </div>
              ))}
            </div>

            <div className="absolute flex size-full flex-wrap items-center justify-center p-2">
              <BattleFinished
                battle={battle}
                currentBattleState={currentBattleState}
                isInitialized
              />
            </div>

            {((currentBattleState === BattleStates.PLAYING &&
              !shouldPlayTieBreaker) ||
              currentBattleState === BattleStates.PREPARING) &&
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
                    <MobileIcon className="absolute bottom-[-36px] h-[74px] w-[21px] md:hidden" />
                  </div>
                );
              })}

            <OverlayContainer className="absolute z-30 flex size-full flex-wrap items-center justify-center p-2">
              {currentBattleState === BattleStates.COUNTDOWN && (
                <Countdown
                  eosBlockId={eosBlockId}
                  publicSeed={publicSeed}
                  countFrom={3}
                  currentBattleState={currentBattleState}
                />
              )}

              {shouldPlayTieBreaker &&
                battle.winners &&
                currentBattleState !== BattleStates.FINISHED && (
                  <GameTie
                    users={battle.users}
                    mode={playerModeRef.current}
                    winners={battle.winners.winningTeamUsers}
                    seed={battleServerSeedRef.current + eosBlockId}
                  />
                )}
            </OverlayContainer>
          </div>
        </div>
      </div>

      {/* player stats */}
      <div
        className={cn(
          "px-1.5 grid md:gap-3 w-full h-[136px] md:h-[56px] gap-1",
          gridColumnsStyleRef.current,
        )}
      >
        {usersWithSlots.map((user) => (
          <div key={`player-${user.seat}-${user.id}`}>
            <PlayerStats
              currentBattleState={currentBattleState}
              user={user}
              playerMode={playerModeRef.current}
              drops={filledDrops[user.seat]}
              lastRoundId={roundEndedId}
              isPostGame={battleModeRef.current === EBattleMode.JACKPOT}
              seat={user.seat}
              amountWon={() => getPlayerAmountWon(user.id)}
            />
          </div>
        ))}
      </div>

      {/* drops */}
      <div
        className={cn(
          "px-1.5 grid md:gap-3 w-full h-full gap-1",
          gridColumnsStyleRef.current,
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
              currentBattleState={currentBattleState}
              totalRounds={totalRoundsRef.current}
              lastRoundId={roundEndedId}
            />
          </div>
        ))}
      </div>
    </div>
  );
}
