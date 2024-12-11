"use client";

import { useMutation } from "@tanstack/react-query";
import { useRouter } from "next/navigation";
import { twMerge } from "tailwind-merge";
import { useShallow } from "zustand/react/shallow";

import { Box } from "@/components/box";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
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
  } = useBattlesStore(
    useShallow((state) => ({
      selectedCases: state.selectedCases,
      selectedVersus: state.selectedVersus,
      selectedMode: state.selectedMode,
      isPrivate: state.isPrivate,
      isGoldenSpin: state.isGoldenSpin,
    })),
  );

  const { mutate, isPending: loading } = useMutation({
    mutationFn: createBattle,
    onSuccess: (res) => {
      if (res && res.data.id) {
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
      goldenSpin: isGoldenSpin,
    });
  };

  return (
    <Box className="h-auto w-full flex items-center p-4 max-md:w-full my-4">
      <div className="flex w-full gap-4">
        <div className="flex flex-col items-start gap-1">
          <Label htmlFor="Players">Players</Label>
          <div className="flex w-full items-center gap-1">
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
                    ? "bg-gray-secondary/50"
                    : "text-white",
                )}
              >
                {BattlePlayerModeTexts[option]}
              </Button>
            ))}
          </div>
        </div>
        <div className="flex flex-col items-start gap-1">
          <Label htmlFor="gamemode">Gamemode</Label>
          <div className="flex w-full items-center gap-1">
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
                      ? "bg-gray-secondary/50"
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

        <div className="flex gap-2 justify-between items-center w-full">
          <div className="flex flex-col items-start gap-1 w-full">
            <Label htmlFor="private">Private battle</Label>

            <Switch
              checked={isPrivate}
              onCheckedChange={(checked) =>
                useBattlesStore.setState({ isPrivate: checked })
              }
            />
          </div>
          <div className="flex flex-col items-start gap-1 w-full">
            <Label htmlFor="golden-spin">Golden Spin</Label>

            <Switch
              checked={isGoldenSpin}
              onCheckedChange={(checked) =>
                useBattlesStore.setState({ isGoldenSpin: checked })
              }
            />
          </div>
        </div>

        <Button
          shadows="gold"
          className="w-full md:hidden"
          onClick={onCreateBattle}
          loading={false}
        >
          Create Battle
        </Button>
      </div>
    </Box>
  );
}
