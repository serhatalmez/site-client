"use client";

import { useMutation } from "@tanstack/react-query";
import { twMerge } from "tailwind-merge";
import { useShallow } from "zustand/react/shallow";

import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Icons } from "@/constants/icons";
import { useAppStore } from "@/features/app/store";
import type { BattleGamemodeForm } from "@/features/battles/constants";
import {
  BATTLE_GAMEMODES,
  EBattleMode,
  EBattlePlayerMode,
} from "@/features/battles/constants";
import { createBattle } from "@/features/battles/domain";
import { useBattlesStore } from "@/features/battles/store";
import { GameType } from "@/features/site/types";
import { EUserRoles } from "@/features/user/types";
import useAsyncRouter from "@/hooks/useAsyncRouter";
import { trackBet } from "@/utils/google";

import CreateBattleGamemodeItem from "./cb-gamemode-item";

export function CreateBattleForm() {
  const router = useAsyncRouter();

  const {
    selectedCases,
    selectedVersus,
    selectedMode,
    isPrivate,
    isGoldenSpin,
    isFastSpin,
    isFunded,
    isCrazy,
  } = useBattlesStore(
    useShallow((state) => ({
      selectedCases: state.selectedCases,
      selectedVersus: state.selectedVersus,
      selectedMode: state.selectedMode,
      isPrivate: state.isPrivate,
      isGoldenSpin: state.isGoldenSpin,
      isFastSpin: state.isFastSpin,
      isCrazy: state.isCrazy,
      isFunded: state.isFunded,
    })),
  );

  const { me, houseEdge } = useAppStore(
    useShallow((state) => ({
      me: state.me,
      houseEdge: state.houseEdge,
    })),
  );

  const { mutate } = useMutation({
    mutationFn: createBattle,
    onSuccess: async (res) => {
      if (res && res.data.id) {
        trackBet(
          res.data.transactionId,
          houseEdge.CASE_BATTLES,
          GameType.CASE_BATTLES,
          res.data.totalCost,
        );

        await router.push(`/battles/${res.data.id}`);

        useBattlesStore.setState({
          selectedCases: [],
          selectedVersus: EBattlePlayerMode.ONE_V_ONE,
          selectedMode: EBattleMode.NORMAL,
          isPrivate: false,
          isGoldenSpin: false,
          isFastSpin: false,
          isFunded: false,
        });
      }
    },
  });

  const onCreateBattle = () => {
    const battleCases = selectedCases.map((item) => ({
      id: item.id,
      amount: item.amount ? item.amount : 0,
    }));

    mutate({
      cases: battleCases,
      playerMode: selectedVersus,
      mode: selectedMode,
      isPrivate: isPrivate,
      isGoldenSpin: isGoldenSpin,
      isFunded: isFunded,
      isFastSpin: isFastSpin,
      isCrazy: isCrazy,
    });
  };
  return (
    <div className="flex h-auto w-full flex-col items-center gap-6">
      <div className="flex w-full flex-col gap-4">
        <div className="font-medium text-light-2">Gamemode</div>
        <div className="flex w-full flex-col items-center gap-3 md:flex-row">
          {BATTLE_GAMEMODES.map((mode) => (
            <CreateBattleGamemodeItem
              key={mode.title}
              itemTitle={mode.title as BattleGamemodeForm}
              itemDescription={mode.description}
              itemGamemode={mode.gamemode}
              itemIcon={mode.icon}
              selectedMode={selectedMode}
              selectedVersus={selectedVersus}
              data={mode.data}
              onSelect={(value, playerMode) => {
                useBattlesStore.setState({
                  selectedMode: value as EBattleMode,
                  selectedVersus: playerMode as EBattlePlayerMode,
                });
              }}
            />
          ))}
        </div>
      </div>
      <div className="flex w-full flex-col gap-4">
        <div className="flex w-full flex-row justify-between">
          <div className="font-medium text-light-2">Battle Options</div>
          <div className="flex flex-row gap-4">
            <div className="flex flex-row items-center gap-2">
              <TooltipProvider delayDuration={0}>
                <Tooltip>
                  <TooltipTrigger>
                    <Icons.InfoFilled className="size-5 text-gray-extra-light" />
                  </TooltipTrigger>
                  <TooltipContent className="max-w-64 border border-light-4 bg-dark-1 text-light-2">
                    <p>
                      Toggle to highlight premium items during case openings.
                    </p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
              <Label className="text-sm"> Golden Spin</Label>
              <Switch
                checked={isGoldenSpin}
                onCheckedChange={() => {
                  useBattlesStore.setState({ isGoldenSpin: !isGoldenSpin });
                }}
                size={"sm"}
                logo
              />
            </div>
            <div className="flex flex-row items-center gap-2">
              <TooltipProvider delayDuration={0}>
                <Tooltip>
                  <TooltipTrigger>
                    <Icons.InfoFilled className="size-5 text-gray-extra-light" />
                  </TooltipTrigger>
                  <TooltipContent className="max-w-64 border border-light-4 bg-dark-1 text-light-2">
                    <p>Toggle to speed up the battle.</p>
                  </TooltipContent>
                </Tooltip>
              </TooltipProvider>
              <Label className="text-sm">Fast Spin</Label>
              <Switch
                checked={isFastSpin}
                onCheckedChange={() => {
                  useBattlesStore.setState({ isFastSpin: !isFastSpin });
                }}
                size={"sm"}
              />
            </div>

            {me?.role == EUserRoles.YOUTUBER && (
              <div className="flex flex-row items-center gap-2">
                <Label className="text-sm">Funded Battle</Label>
                <Switch
                  checked={isFunded}
                  onCheckedChange={() => {
                    useBattlesStore.setState({ isFunded: !isFunded });
                  }}
                  size={"sm"}
                />
              </div>
            )}
          </div>
        </div>

        <div className="grid h-fit w-full grid-cols-1 items-center gap-3 md:grid-cols-2 2xl:grid-cols-4">
          <div
            className={twMerge(
              "flex w-full h-full cursor-pointer gap-6 rounded border border-gray-secondary bg-dark-secondary p-6",
              isPrivate && "bg-[#29181D] border-[#5D292B]",
              !isPrivate && "hover:bg-[#202430] hover:border-[#202430]",
            )}
            onClick={() => useBattlesStore.setState({ isPrivate: !isPrivate })}
          >
            <div className="flex items-center">
              <Icons.TierLocked
                className={twMerge(
                  "size-6",
                  isPrivate ? "text-[#FF7676]" : "text-[#707689]",
                )}
              />
            </div>
            <div className="flex flex-col gap-3">
              <div className="font-bold text-white">Private Battle</div>
              <div
                className={twMerge(
                  "text-sm text-[#707689]",
                  isPrivate ? "text-[#FF7676]" : "text-[#707689]",
                )}
              >
                Only people with the battle will be able to join.
              </div>
            </div>
          </div>

          <div
            className={twMerge(
              "flex w-full h-full cursor-pointer gap-6 rounded border border-gray-secondary bg-dark-secondary p-6",
              isCrazy && "bg-[#232034] border-[#473C68]",
              !isCrazy && "hover:bg-[#202430] hover:border-[#202430]",
            )}
            onClick={() =>
              useBattlesStore.setState({ selectedMode: EBattleMode.CURSED })
            }
          >
            <div className="flex items-center">
              <Icons.BattleCursed
                className={twMerge(
                  "size-6",
                  isCrazy ? "text-[#9C7BFF]" : "text-[#707689]",
                )}
              />
            </div>
            <div className="flex flex-col gap-3">
              <div className="font-bold text-white">Cursed Mode</div>
              <div
                className={twMerge(
                  "text-sm text-[#707689]",
                  isCrazy ? "text-[#9C7BFF]" : "text-[#707689]",
                )}
              >
                The player/team that get the least coins dropped will win the
                battle.
              </div>
            </div>
          </div>

          <div
            className={twMerge(
              "flex w-full relative h-full cursor-pointer gap-6 rounded border border-gray-secondary bg-dark-secondary p-6",
              selectedMode === EBattleMode.TERMINAL
                ? "bg-[#292418] border-[#614A11]"
                : "hover:bg-[#202430] hover:border-[#202430]",
              selectedMode === EBattleMode.GROUP && "cursor-not-allowed",
            )}
            onClick={() => {
              // Simply toggle between TERMINAL and NORMAL modes
              if (selectedMode !== EBattleMode.GROUP) {
                useBattlesStore.setState({
                  selectedMode:
                    selectedMode === EBattleMode.TERMINAL
                      ? EBattleMode.NORMAL
                      : EBattleMode.TERMINAL,
                });
              }
            }}
          >
            {selectedMode === EBattleMode.GROUP && (
              <div className="absolute left-0 top-0 flex size-full items-center justify-center p-6 text-center text-sm text-light-2">
                Terminal mode is not available in group battles.
              </div>
            )}
            <div
              className={twMerge(
                "flex items-center",
                selectedMode === EBattleMode.GROUP && "blur",
              )}
            >
              <Icons.Warning
                className={twMerge(
                  "size-6",
                  selectedMode === EBattleMode.TERMINAL
                    ? "text-[#E4A50C]"
                    : "text-[#707689]",
                )}
              />
            </div>
            <div
              className={twMerge(
                "flex flex-col gap-3",
                selectedMode === EBattleMode.GROUP && "blur",
              )}
            >
              <div className="font-bold text-white">Terminal Mode</div>
              <div
                className={twMerge(
                  "text-sm text-[#707689]",
                  selectedMode === EBattleMode.TERMINAL
                    ? "text-[#E4A50C]"
                    : "text-[#707689]",
                )}
              >
                Only the last the round matters. Who wins the last round wins
                the entire battle.
              </div>
            </div>
          </div>

          <div
            className={twMerge(
              "flex w-full relative h-full cursor-pointer gap-6 rounded border border-gray-secondary bg-dark-secondary p-6",
              selectedMode === EBattleMode.JACKPOT
                ? "bg-[#1E302B] border-[#21482C]"
                : "hover:bg-[#202430] hover:border-[#202430]",
              selectedMode === EBattleMode.GROUP && "cursor-not-allowed",
            )}
            onClick={() => {
              if (selectedMode !== EBattleMode.GROUP) {
                useBattlesStore.setState({
                  selectedMode:
                    selectedMode === EBattleMode.JACKPOT
                      ? EBattleMode.NORMAL
                      : EBattleMode.JACKPOT,
                });
              }
            }}
          >
            {selectedMode === EBattleMode.GROUP && (
              <div className="absolute left-0 top-0 flex size-full items-center justify-center p-6 text-center text-sm text-light-2">
                Jackpot mode is not available in group battles.
              </div>
            )}
            <div
              className={twMerge(
                "flex items-center",
                selectedMode === EBattleMode.GROUP && "blur",
              )}
            >
              <Icons.clover
                className={twMerge(
                  "size-6",
                  selectedMode === EBattleMode.JACKPOT
                    ? "text-[#58F67B]"
                    : "text-[#707689]",
                )}
              />
            </div>
            <div
              className={twMerge(
                "flex flex-col gap-3",
                selectedMode === EBattleMode.GROUP && "blur",
              )}
            >
              <div className="font-bold text-white">Jackpot Mode</div>
              <div
                className={twMerge(
                  "text-sm text-[#707689]",
                  selectedMode === EBattleMode.JACKPOT
                    ? "text-[#58F67B]"
                    : "text-[#707689]",
                )}
              >
                Compete for the jackpot prize pool.
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
