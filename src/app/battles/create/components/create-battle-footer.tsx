"use client";

import { Trans } from "@lingui/react/macro";
import { useMutation } from "@tanstack/react-query";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useMemo } from "react";
import { useShallow } from "zustand/react/shallow";

import { CoinDisplayer } from "@/components/coin-displayer";
import { SlidingNumber } from "@/components/sliding-number";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/features/app/store";
import { BattleMode, BattlePlayerMode } from "@/features/battles/constants";
import { createBattle } from "@/features/battles/domain";
import { useBattlesStore } from "@/features/battles/store";
import { GameType } from "@/features/site/types";
import Coin from "@/icons/coin.svg";
import { cn } from "@/lib/utils";
import { commafy } from "@/utils/commafy";
import { trackBet } from "@/utils/google";
import { settings } from "@/utils/settings";

export function CreateBattleFooter() {
  const router = useRouter();
  const { houseEdge } = useAppStore(
    useShallow(({ houseEdge }) => ({ houseEdge })),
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
      [BattlePlayerMode.ONE_V_ONE]: 2,
      [BattlePlayerMode.ONE_V_ONE_V_ONE]: 3,
      [BattlePlayerMode.ONE_V_ONE_V_ONE_V_ONE]: 4,
      [BattlePlayerMode.TWO_V_TWO]: 4,
      [BattlePlayerMode.THREE_V_THREE]: 6,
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
          selectedVersus: BattlePlayerMode.ONE_V_ONE,
          selectedMode: BattleMode.NORMAL,
          isPrivate: false,
          isGoldenSpin: true,
          isFastSpin: false,
          isFunded: false,
          isDiscounted: false,
          discountPercentage: 0.2,
          fundedPercentage: 0.2,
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
    let discount = 1;
    const battleCases = selectedCases.map((item) => ({
      id: item.id,
      amount: item.amount ? item.amount : 0,
    }));

    if (isDiscounted && discountPercentage) {
      const max = 100;
      const currentDiscount = discountPercentage * max;
      discount = 1 - currentDiscount / max;
    } else {
      discount = 1;
    }

    if (discount < 0.2) {
      discount = 0.2; // Minimum discount of 20%
    } else if (discount > 0.8) {
      discount = 0.8; // Maximum discount of 80%
    }

    discount = Math.floor(discount * 100) / 100; // Round to two decimal places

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
      fundedPercentage: fundedPercentage ? fundedPercentage : 0,
      discountPercentage: discount,
    });
  };

  return (
    <div className="flex size-full items-center justify-end rounded-sm">
      <div className="flex gap-8">
        <div className="flex items-center gap-2">
          <span className="text-sm font-medium text-light-3">
            {" "}
            <Trans id="battle.footer.join_cost">Join Cost</Trans>
          </span>
          {/* <span className="relative flex items-center gap-1 text-white">
            <Coin className="size-4" />
            {isDiscounted && discountPercentage ? (
              <span className="text-light-4 line-through">
                {commafy(totalCost)}
              </span>
            ) : null}
            <span
              className={cn(
                "font-bold",
                ((isDiscounted && discountPercentage) ||
                  (isFunded && fundedPercentage)) &&
                  "text-green-1 ml-2",
              )}
            >
              {(() => {
                let finalCost = totalCost;
                if (isDiscounted && discountPercentage) {
                  finalCost = finalCost * (1 - discountPercentage);
                }
                if (isFunded && fundedPercentage) {
                  finalCost = finalCost * (1 - fundedPercentage);
                }

                return finalCost === totalCost
                  ? totalCost.toFixed(2)
                  : commafy(finalCost);
              })()}
            </span>
          </span> */}
          <CoinDisplayer
            animate
            amount={
              isDiscounted && discountPercentage
                ? Math.floor(totalCost * (1 - discountPercentage) * 100) / 100
                : totalCost
            }
          />
        </div>
        <div className="flex items-center gap-2.5 text-sm font-bold text-white">
          <span className="text-sm font-medium text-light-3">
            <Trans id="battle.footer.rounds">Rounds</Trans>
          </span>
          <SlidingNumber value={totalRounds} maxDecimalPlaces={0} />
        </div>
        <div className="relative flex gap-2">
          <Button
            className="h-10 w-32 gap-0.5 md:inline-flex"
            size="sm"
            onClick={onCreateBattle}
            loading={loading}
          >
            <Trans id="battle.footer.create">Create Battle</Trans>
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
