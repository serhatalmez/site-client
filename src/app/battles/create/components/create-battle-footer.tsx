"use client";

import { useMutation } from "@tanstack/react-query";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useMemo } from "react";
import { useShallow } from "zustand/react/shallow";

import { Button } from "@/components/ui/button";
import { useAppStore } from "@/features/app/store";
import { EBattleMode, EBattlePlayerMode } from "@/features/battles/constants";
import { createBattle } from "@/features/battles/domain";
import { useBattlesStore } from "@/features/battles/store";
import { GameType } from "@/features/site/types";
import Coin from "@/icons/coin.svg";
import { trackBet } from "@/utils/google";
import { settings } from "@/utils/settings";

export function CreateBattleFooter() {
  const router = useRouter();
  const { serverInfo, houseEdge } = useAppStore(
    useShallow(({ serverInfo, houseEdge }) => ({ serverInfo, houseEdge })),
  );

  const {
    selectedCases,
    selectedVersus,
    selectedMode,
    isPrivate,
    isGoldenSpin,
    isFunded,
    isFastSpin,
    isCrazy,
    isDiscounted,
    discountPercentage,
    fundedPercentage,
  } = useBattlesStore(
    useShallow((state) => ({
      selectedCases: state.selectedCases,
      selectedVersus: state.selectedVersus,
      selectedMode: state.selectedMode,
      isPrivate: state.isPrivate,
      isGoldenSpin: state.isGoldenSpin,
      isFunded: state.isFunded,
      isFastSpin: state.isFastSpin,
      isCrazy: state.isCrazy,
      isDiscounted: state.isDiscounted,
      discountPercentage: state.discountPercentage,
      fundedPercentage: state.fundedPercentage,
    })),
  );

  const totalRounds = selectedCases.reduce(
    (acc, curr) => acc + (curr.amount ? curr.amount : 0),
    0,
  );

  const totalMaxPayout = useMemo(() => {
    const versusModeToMultiplier = {
      [EBattlePlayerMode.ONE_V_ONE]: 2,
      [EBattlePlayerMode.ONE_V_ONE_V_ONE]: 3,
      [EBattlePlayerMode.ONE_V_ONE_V_ONE_V_ONE]: 4,
      [EBattlePlayerMode.TWO_V_TWO]: 4,
    };

    return selectedCases.reduce((total, currentCase) => {
      const maxSkinPrice =
        currentCase.skins?.reduce((max, skin) => {
          return Math.max(max, Number(skin?.price) || 0);
        }, 0) || 0;

      const validAmount = Math.max(0, Number(currentCase.amount) || 0);

      const versusMultiplier = selectedVersus
        ? versusModeToMultiplier[selectedVersus] || 1
        : 1;

      return total + maxSkinPrice * validAmount * versusMultiplier;
    }, 0);
  }, [selectedCases, selectedVersus]);

  const totalCost = selectedCases.reduce(
    (acc, curr) =>
      acc + (curr.amount && curr.price ? curr.price * curr.amount : curr.price),
    0,
  );

  const { mutate, isPending: loading } = useMutation({
    mutationFn: createBattle,
    onSuccess: (res) => {
      if (res && res.data && res.data.id) {
        useBattlesStore.setState({
          selectedCases: [],
          selectedVersus: EBattlePlayerMode.ONE_V_ONE,
          selectedMode: EBattleMode.NORMAL,
          isPrivate: false,
          isGoldenSpin: false,
          isFastSpin: false,
          isFunded: false,
          isDiscounted: false,
          discountPercentage: 0,
          fundedPercentage: 0,
        });

        trackBet(
          res.data.transactionId,
          houseEdge.CASE_BATTLES,
          GameType.CASE_BATTLES,
          res.data.totalCost,
        );

        router.push(`/battles/${res.data.id}`);
      }
    },
  });

  const onCreateBattle = () => {
    const battleCases = selectedCases.map((item) => ({
      id: item.id,
      amount: item.amount ? item.amount : 0,
    }));

    // Calculate the discounted value between 20 and 80 based on discountPercentage (0-100)
    const min = 20;
    const max = 80;
    const discount = discountPercentage ? discountPercentage : 0;
    const discountedValue = min + ((max - min) * discount) / 100;

    mutate({
      cases: battleCases,
      playerMode: selectedVersus,
      mode: selectedMode,
      isPrivate: isPrivate,
      isGoldenSpin: isGoldenSpin,
      isFunded: isFunded,
      isFastSpin: isFastSpin,
      isCrazy: isCrazy,
      isDiscounted: isDiscounted,
      discountPercentage: discountedValue,
      fundedPercentage: fundedPercentage ? fundedPercentage : 0,
    });
  };

  return (
    <div className="flex size-full items-center justify-end rounded">
      <div className="flex gap-4 xl:gap-8">
        <div className="flex items-center gap-2.5">
          <span className="text-sm text-light-2">Join Cost</span>
          <span className="flex items-center gap-2 text-white">
            <Coin className="size-4" />
            <span className="font-bold">{totalCost.toFixed(2)}</span>
          </span>
        </div>
        <div className="flex items-center gap-2.5">
          <span className="text-sm text-light-2">Rounds</span>
          <span className="font-bold text-white">{totalRounds}</span>
        </div>
        <div className="relative flex gap-2">
          <Button
            className="h-10 w-32 gap-0.5 md:inline-flex"
            size="sm"
            onClick={onCreateBattle}
            requiresAuth
            loading={loading}
          >
            Create Battle
            {settings.eventMode === "xmas" && (
              <Image
                src="https://cdn.csgold.bet/assets/v2/xmas/create_battle_snow.webp"
                alt="snow"
                width={36}
                height={32}
                className="pointer-events-none absolute -bottom-3 -right-1 z-50"
              />
            )}
          </Button>
        </div>
      </div>
    </div>
  );
}
