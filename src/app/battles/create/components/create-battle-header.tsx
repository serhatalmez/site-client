"use client";

import { useMutation } from "@tanstack/react-query";
import { ChevronLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useMemo } from "react";
import { useShallow } from "zustand/react/shallow";

import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import { useAppStore } from "@/features/app/store";
import { EBattleMode, EBattlePlayerMode } from "@/features/battles/constants";
import { createBattle } from "@/features/battles/domain";
import { useBattlesStore } from "@/features/battles/store";
import { EModalType } from "@/features/modal/types";
import { GameType } from "@/features/site/types";
import { useModal } from "@/hooks/useModal";
import { trackBet } from "@/utils/google";
import { settings } from "@/utils/settings";

export function CreateBattleHeader() {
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
  } = useBattlesStore(
    useShallow(
      ({
        selectedCases,
        selectedVersus,
        selectedMode,
        isPrivate,
        isGoldenSpin,
        isFunded,
        isFastSpin,
      }) => ({
        selectedCases: selectedCases,
        selectedVersus: selectedVersus,
        selectedMode: selectedMode,
        isPrivate: isPrivate,
        isGoldenSpin: isGoldenSpin,
        isFunded: isFunded,
        isFastSpin: isFastSpin,
      }),
    ),
  );

  const { openModal } = useModal(EModalType.INFO_MODAL);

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
      if (res && res.data.id) {
        useBattlesStore.setState({
          selectedCases: [],
          selectedVersus: EBattlePlayerMode.ONE_V_ONE,
          selectedMode: EBattleMode.NORMAL,
          isPrivate: false,
          isGoldenSpin: false,
          isFastSpin: false,
          isFunded: false,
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

    mutate({
      cases: battleCases,
      playerMode: selectedVersus,
      mode: selectedMode,
      isPrivate: isPrivate,
      isGoldenSpin: isGoldenSpin,
      isFunded: isFunded,
      isFastSpin: isFastSpin,
    });
  };

  return (
    <div className="flex size-full items-center justify-between rounded bg-dark-secondary p-4">
      <div className="relative flex gap-4">
        <Link href="/battles">
          <Button size="sm-icon" variant="secondary">
            <ChevronLeft />
          </Button>
        </Link>
        <div className="flex items-center gap-2 font-medium text-foreground">
          <Icons.Battles className="size-5" />
          <span className="text-[#F0F2F5]">Create Battle</span>
        </div>

        {settings.eventMode === "xmas" && (
          <Image
            src="https://cdn.csgold.bet/assets/v2/xmas/under_battle_back.webp"
            alt="snow"
            width={70}
            height={50}
            className="pointer-events-none absolute -bottom-6 left-1/2 z-50 -translate-x-1/2"
          />
        )}
      </div>
      <div className="flex gap-4 xl:gap-8">
        <div className="flex flex-col text-end">
          <span className="text-white">{totalRounds}</span>
          <span className="text-xs text-foreground">Rounds</span>
        </div>
        <div className="flex flex-col text-end">
          <span className="flex items-center justify-end text-white">
            <Icons.Coin className="mr-1.5 size-4" />
            {totalCost.toFixed(2)}
          </span>
          <span className="text-xs text-foreground">Join Cost</span>
        </div>
        <div className="relative flex gap-2">
          <Button
            className="hidden w-36 md:block"
            size="sm"
            onClick={onCreateBattle}
            requiresAuth
            loading={loading}
            disabled={
              totalMaxPayout > (serverInfo?.maxPayout.BATTLES.USER ?? Infinity)
            }
          >
            {totalMaxPayout > (serverInfo?.maxPayout.BATTLES.USER ?? Infinity)
              ? "Maximum exceed"
              : "Create Battle"}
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
