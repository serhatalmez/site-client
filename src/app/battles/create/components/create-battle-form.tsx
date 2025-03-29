// CreateBattleForm.jsx
"use client";

import { useMutation } from "@tanstack/react-query";
import { twMerge } from "tailwind-merge";
import { useShallow } from "zustand/react/shallow";

import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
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
      <div className="flex w-full flex-col gap-6">
        <div className="font-medium text-[#707689]">Gamemode</div>
        <div className="flex w-full items-center gap-3">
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
      <div className="flex w-full flex-col gap-6">
        <div className="flex w-full flex-row justify-between gap-6">
          <div className="font-medium text-[#707689]">Battle Options</div>
          <div className="flex flex-row gap-4">
            <div className="flex flex-row items-center gap-2">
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

        <div className="flex w-full items-center gap-3">
          <div
            className={twMerge(
              "flex w-full cursor-pointer gap-6 rounded border border-gray-secondary bg-dark-secondary p-6",
              isPrivate && "bg-[#29181D] border-[#5D292B]",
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
              "flex w-full cursor-pointer gap-6 rounded border border-gray-secondary bg-dark-secondary p-6",
              isCrazy && "bg-[#232034] border-[#473C68]",
            )}
            onClick={() => {
              if (!isCrazy) {
                useBattlesStore.setState({
                  isCrazy: true,
                });
              } else {
                useBattlesStore.setState({
                  isCrazy: false,
                });
              }
            }}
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
                Only people with the battle will be able to join.
              </div>
            </div>
          </div>

          <div
            className={twMerge(
              "flex w-full cursor-pointer gap-6 rounded border border-gray-secondary bg-dark-secondary p-6",
              selectedMode === EBattleMode.TERMINAL &&
                "bg-[#292418] border-[#614A11]",
            )}
            onClick={() => {
              if (selectedMode !== EBattleMode.TERMINAL) {
                const previousMode = selectedMode;
                useBattlesStore.setState({
                  selectedMode: EBattleMode.TERMINAL,
                  previousMode: previousMode,
                });
              } else {
                const prevMode = useBattlesStore.getState().previousMode;
                const previousMode =
                  prevMode && prevMode !== EBattleMode.JACKPOT
                    ? prevMode
                    : EBattleMode.NORMAL;

                useBattlesStore.setState({
                  selectedMode: previousMode,
                });
              }
            }}
          >
            <div className="flex items-center">
              <Icons.Warning
                className={twMerge(
                  "size-6",
                  selectedMode === EBattleMode.TERMINAL
                    ? "text-[#E4A50C]"
                    : "text-[#707689]",
                )}
              />
            </div>
            <div className="flex flex-col gap-3">
              <div className="font-bold text-white">Terminal Mode</div>
              <div
                className={twMerge(
                  "text-sm text-[#707689]",
                  selectedMode === EBattleMode.TERMINAL
                    ? "text-[#E4A50C]"
                    : "text-[#707689]",
                )}
              >
                Only people with the battle will be able to join.
              </div>
            </div>
          </div>

          <div
            className={twMerge(
              "flex w-full cursor-pointer gap-6 rounded border border-gray-secondary bg-dark-secondary p-6",
              selectedMode === EBattleMode.JACKPOT &&
                "bg-[#29231A] border-[#8B6B3D]",
            )}
            onClick={() => {
              if (selectedMode !== EBattleMode.JACKPOT) {
                const previousMode = selectedMode;
                useBattlesStore.setState({
                  selectedMode: EBattleMode.JACKPOT,
                  previousMode: previousMode,
                });
              } else {
                const prevMode = useBattlesStore.getState().previousMode;
                const previousMode =
                  prevMode && prevMode !== EBattleMode.TERMINAL
                    ? prevMode
                    : EBattleMode.NORMAL;

                useBattlesStore.setState({
                  selectedMode: previousMode,
                });
              }
            }}
          >
            <div className="flex items-center">
              <Icons.ArrowDown
                className={twMerge(
                  "size-6",
                  selectedMode === EBattleMode.JACKPOT
                    ? "text-[#FFC107]"
                    : "text-[#707689]",
                )}
              />
            </div>
            <div className="flex flex-col gap-3">
              <div className="font-bold text-white">JackPot Mode</div>
              <div
                className={twMerge(
                  "text-sm text-[#707689]",
                  selectedMode === EBattleMode.JACKPOT
                    ? "text-[#FFC107]"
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
