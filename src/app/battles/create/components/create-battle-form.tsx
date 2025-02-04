"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { twMerge } from "tailwind-merge";
import { useShallow } from "zustand/react/shallow";

import { Box } from "@/components/box";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useAppStore } from "@/features/app/store";
import {
  BattleModeIcons,
  BattleModeTexts,
  BattlePlayerModeTexts,
  EBattleMode,
  EBattlePlayerMode,
} from "@/features/battles/constants";
import { createBattle } from "@/features/battles/domain";
import { useBattlesStore } from "@/features/battles/store";

export function CreateBattleForm() {
  const router = useRouter();
  const {
    selectedCases,
    selectedVersus,
    selectedMode,
    isPrivate,
    isGoldenSpin,
    isFastSpin,
    isFunded,
  } = useBattlesStore(
    useShallow((state) => ({
      selectedCases: state.selectedCases,
      selectedVersus: state.selectedVersus,
      selectedMode: state.selectedMode,
      isPrivate: state.isPrivate,
      isGoldenSpin: state.isGoldenSpin,
      isFastSpin: state.isFastSpin,
      isFunded: state.isFunded,
    })),
  );

  const { me } = useAppStore(
    useShallow((state) => ({
      me: state.me,
    })),
  );

  const { mutate, isPending: loading } = useMutation({
    mutationFn: createBattle,
    onSuccess: (res) => {
      if (res && res.data.id) {
        router.push(`/battles/${res.data.id}`);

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
    });
  };

  return (
    <Box className="my-4 flex h-auto w-full items-center p-4 max-md:w-full">
      <div className="flex w-full flex-col gap-16 md:flex-row">
        <div className="flex flex-col items-start gap-4">
          <Label htmlFor="Players">Players</Label>
          <div className="flex w-full items-center gap-2">
            {Object.values(EBattlePlayerMode).map((option) => (
              <Button
                key={option.toString()}
                onClick={() =>
                  useBattlesStore.setState({ selectedVersus: option })
                }
                size={"sm"}
                variant="secondary"
                className={twMerge(
                  "w-full xl:w-24",
                  selectedVersus !== option
                    ? "bg-gray-secondary/30"
                    : "text-white",
                )}
              >
                {BattlePlayerModeTexts[option]}
              </Button>
            ))}
          </div>
        </div>
        <div className="flex flex-col items-start gap-4">
          <Label htmlFor="gamemode">Gamemode</Label>
          <div className="flex w-full items-center gap-2">
            {Object.values(EBattleMode).map((option) => {
              const Icon = BattleModeIcons[option];

              return (
                <Button
                  variant="secondary"
                  key={option.toString()}
                  onClick={() =>
                    useBattlesStore.setState({ selectedMode: option })
                  }
                  size={"sm"}
                  className={twMerge(
                    "w-full xl:w-24",
                    selectedMode !== option
                      ? "bg-gray-secondary/30"
                      : "text-white",
                  )}
                >
                  <Icon className="size-4" />
                  {BattleModeTexts[option]}
                </Button>
              );
            })}
          </div>
        </div>

        <div className="flex w-full items-start justify-between">
          <div className="flex w-full flex-col items-start gap-4">
            <Label htmlFor="private">Private battle</Label>

            <Switch
              id="private"
              checked={isPrivate}
              onCheckedChange={(checked) =>
                useBattlesStore.setState({ isPrivate: checked })
              }
            />
          </div>

          <div className="flex w-full flex-col items-start gap-4">
            <Label htmlFor="golden-spin">Golden Spin</Label>

            <Switch
              id="golden-spin"
              checked={isGoldenSpin}
              logo
              onCheckedChange={(checked) =>
                useBattlesStore.setState({ isGoldenSpin: checked })
              }
            />
          </div>

          <div className="flex w-full flex-col items-start gap-4">
            <Label htmlFor="golden-spin">Fast Spin</Label>

            <Switch
              id="fast-spin"
              checked={isFastSpin}
              onCheckedChange={(checked) =>
                useBattlesStore.setState({ isFastSpin: checked })
              }
            />
          </div>

          {me?.role === "YOUTUBER" && (
            <div className="flex w-full flex-col items-start gap-4">
              <Label htmlFor="funded-battles">Funded Battles</Label>

              <Switch
                id="funded-battles"
                checked={isFunded}
                onCheckedChange={(checked) =>
                  useBattlesStore.setState({ isFunded: checked })
                }
              />
            </div>
          )}
        </div>

        <Button
          className="w-full md:hidden"
          onClick={onCreateBattle}
          loading={loading}
        >
          Create Battle
        </Button>
      </div>
    </Box>
  );
}
