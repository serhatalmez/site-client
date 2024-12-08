/* eslint-disable react-hooks/exhaustive-deps */

"use client";

import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { twMerge } from "tailwind-merge";
import { useShallow } from "zustand/react/shallow";

import { CreationCase } from "@/app/battles/create/components/creation-case";
import PlusIcon from "@/assets/icons/plus.svg";
import { Box } from "@/components/box";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Icons } from "@/constants/icons";
import { useBattleContext } from "@/contexts/BattleContext/BattleContext";
import {
  BattleModeIcons,
  BattleModeTexts,
  BattlePlayerModeTexts,
  EBattleMode,
  EBattlePlayerMode,
} from "@/features/battles/constants";
import { getCases } from "@/features/battles/domain";
import type { ICase } from "@/features/battles/types";
import { useModalStore } from "@/features/modal/store";
import { EModalType } from "@/features/modal/types";

const CreateBattle = () => {
  const router = useRouter();
  const searchParams = useSearchParams();
  const {
    selectedCases,
    setSelectedCases,
    createBattle,
    selectedVersus,
    setSelectedVersus,
    selectedMode,
    setSelectedMode,
    isPrivate,
    setIsPrivate,
  } = useBattleContext();

  const { toggleModal } = useModalStore(
    useShallow((state) => ({
      toggleModal: state.toggleModal,
    })),
  );
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const [totalRounds, setTotalRounds] = useState(0);
  const [totalCost, setTotalCost] = useState(0);
  const [draggedCase, setDraggedCase] = useState<ICase | null>(null);
  const [goldenSpin, setGoldenSpin] = useState(true);
  const [createLoading, setCreateLoading] = useState(false);

  const onCreateBattle = () => {
    setCreateLoading(true);
    const battleCases = selectedCases.map((item) => ({
      id: item.id,
      amount: item.amount ? item.amount : 0,
    }));

    createBattle(
      battleCases,
      selectedVersus,
      selectedMode,
      goldenSpin,
      isPrivate,
    )
      .then((res) => {
        if (res && res.id) {
          router.push(`/battles/${res.id}`);
        }
      })
      .finally(() => {
        setTimeout(() => {
          setCreateLoading(false);
        }, 800);
      });
  };

  useEffect(() => {
    setTotalRounds(
      selectedCases.reduce(
        (acc, curr) => acc + (curr.amount ? curr.amount : 0),
        0,
      ),
    );
    setTotalCost(
      selectedCases.reduce(
        (acc, curr) =>
          acc +
          (curr.amount && curr.price ? curr.price * curr.amount : curr.price),
        0,
      ),
    );
  }, [selectedCases]);

  useEffect(() => {
    const draggedIndex = selectedCases.findIndex(
      (item) => item.id === draggedCase?.id,
    );

    if (draggedIndex !== undefined && hoverIndex !== null) {
      setSelectedCases((prevCases) => {
        const updatedCases = [...prevCases];
        const [movedCase] = updatedCases.splice(draggedIndex, 1);
        updatedCases.splice(hoverIndex, 0, movedCase);
        return updatedCases;
      });
    }
  }, [hoverIndex]);

  const updateAmount = (id: number, newAmount: number) => {
    setSelectedCases((prevCases) => {
      const updatedCases = [...prevCases];

      // Find the case by id
      const caseToUpdate = updatedCases.find((item) => item.id === id);

      if (caseToUpdate) {
        // Update the amount if the case is found
        caseToUpdate.amount = newAmount;
      }

      return updatedCases;
    });

    // Remove case if the new amount is 0
    if (newAmount === 0) {
      removeCase(id);
    }
  };

  const removeCase = (id: number) => {
    setSelectedCases((prevCases) => {
      const updatedCases = prevCases.filter((item) => item.id !== id);
      return updatedCases;
    });
  };

  const handleToggle = () => {
    setIsPrivate((prev) => !prev);
  };

  const handleGoldenSpin = () => {
    setGoldenSpin((prev) => !prev);
  };

  const addCase = (newCrate: ICase) => {
    setSelectedCases((prevCases) => [...prevCases, newCrate]);
  };

  const onDragStart = (e: React.DragEvent<HTMLDivElement>, index: number) => {
    e.dataTransfer.setData("text/plain", index.toString());
    setDraggedCase(selectedCases[index]);
  };

  const onDragOver = (e: React.DragEvent<HTMLDivElement>, index: number) => {
    e.preventDefault();
    setHoverIndex(index);
  };

  const onDragEnter = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
  };

  const onDragEnd = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setDraggedCase(null);
  };
  useEffect(() => {
    const configKey = searchParams.get("config");
    if (!configKey) return;
    const storedConfig = sessionStorage.getItem(configKey);
    if (!storedConfig) return;

    const battleConfig = JSON.parse(storedConfig);

    setSelectedMode(battleConfig.mode);
    setSelectedVersus(battleConfig.playerMode);
    setIsPrivate(battleConfig.isPrivate);
    setGoldenSpin(battleConfig.goldenSpin);

    const setupCases = async () => {
      const availableCases = await getCases();
      const configuredCases = battleConfig.cases
        .map((configCase: { id: number; amount: number }) => {
          const matchingCase = availableCases.data.find(
            (c) => c.id === configCase.id,
          );
          if (matchingCase) {
            return {
              ...matchingCase,
              amount: configCase.amount || 1,
            };
          }
          return null;
        })
        .filter(Boolean);

      setSelectedCases(configuredCases);
    };

    setupCases();

    sessionStorage.removeItem(configKey);
  }, []);

  return (
    <div className="main-padding mt-8 flex w-full flex-col items-center max-md:mt-2">
      {/* Header */}
      <div className="flex w-full items-center justify-between gap-4">
        <div className="relative">
          <Link href="/battles">
            <Button className="px-4" variant="secondary">
              Back
            </Button>
          </Link>
          <Image
            src="/assets/v2/xmas/under_battle_back.webp"
            alt="snow"
            width={70}
            height={50}
            className="pointer-events-none absolute -bottom-6 left-1/2 z-50 -translate-x-1/2"
          />
        </div>
        <div className="flex gap-4 xl:gap-8">
          <div className="flex flex-col text-center xl:text-end">
            <span className="text-gold-main">{totalRounds}</span>
            <span className="text-sm text-white/50">Rounds</span>
          </div>
          <div className="flex flex-col text-center xl:text-end">
            <span className="flex items-center justify-end text-gold-main">
              <Icons.Coin className="mr-1.5 size-[18px]" />
              {totalCost.toFixed(2)}
            </span>
            <span className="text-sm text-white/50">Join Cost</span>
          </div>
          <div className="relative flex gap-2">
            <Button
              shadows="gold"
              className="hidden w-28 md:block"
              onClick={onCreateBattle}
              loading={createLoading}
            >
              Create Battle
              <Image
                src="/assets/v2/xmas/create_battle_snow.webp"
                alt="snow"
                width={36}
                height={32}
                className="pointer-events-none absolute -bottom-3 -right-1 z-50"
              />
            </Button>
            <Button
              variant="secondary"
              size="icon"
              onClick={() => toggleModal(EModalType.CASE_BATTLES_INFO, "open")}
            >
              <Icons.Info />
            </Button>
          </div>
        </div>
      </div>
      {/* Battle Settings */}
      <Box className="mt-8 flex h-auto w-full p-3 max-md:mt-2">
        <div className="grid w-full grid-cols-3 items-start gap-4 max-md:grid-cols-1 xl:grid-cols-3x-auto">
          <div className="flex flex-col items-start gap-2">
            {/* <p className="text-white">Players</p> */}
            <Label htmlFor="Players" variant="private" className="text-white">
              Players
            </Label>
            <div className="flex w-full items-center gap-2">
              {Object.values(EBattlePlayerMode).map((option) => (
                <Button
                  key={option.toString()}
                  onClick={() => setSelectedVersus(option)}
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
          <div className="flex flex-col items-start gap-2">
            {/* <p className="text-white">Gamemode</p> */}
            <Label htmlFor="Gamemode" variant="private" className="text-white">
              Gamemode
            </Label>
            <div className="flex w-full items-center gap-2">
              {Object.values(EBattleMode).map((option) => {
                const Icon = BattleModeIcons[option];

                return (
                  <Button
                    variant="secondary"
                    key={option.toString()}
                    onClick={() => setSelectedMode(option)}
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
          <div className="flex items-start justify-between gap-2">
            <div className="flex flex-col items-start gap-2">
              <Label htmlFor="private" variant="private" className="text-white">
                Private battle
              </Label>
              <Switch checked={isPrivate} onCheckedChange={handleToggle} />
            </div>
            <div className="flex flex-col items-start gap-2">
              <Label
                htmlFor="private"
                variant="private"
                className="flex items-center text-white"
              >
                <Image
                  src="/assets/v2/battle/golden_spin.webp"
                  width={20}
                  height={20}
                  alt="Golden Spin"
                  className="mt-0.5"
                />
                <span>Gold spin</span>
              </Label>
              <Switch checked={goldenSpin} onCheckedChange={handleGoldenSpin} />
            </div>
          </div>
          <Button
            shadows="gold"
            className="w-full md:hidden"
            onClick={onCreateBattle}
          >
            Create Battle
          </Button>
        </div>
      </Box>

      {/* Cases Grid */}
      <div className="mt-6 grid w-full grid-cols-battle-cases items-center gap-6 transition-all max-md:grid-cols-2 max-md:gap-2">
        <div
          className="transiton-all z-10 flex h-[270px] w-full cursor-pointer flex-col items-center justify-center rounded-md border border-gray-17 bg-dark-secondary duration-300 hover:scale-105 md:w-[210px]"
          onClick={() => toggleModal(EModalType.CASE_SELECTOR, "open")}
        >
          <div className="flex flex-col items-center justify-center gap-2">
            <Button variant="secondary" size="icon">
              <PlusIcon />
            </Button>
            <span className="text-gold-main">Add Case</span>
          </div>
        </div>
        {selectedCases.map((battleCase, index) => (
          <div
            key={`cases-${index}`}
            draggable
            onDragStart={(e) => onDragStart(e, index)}
            onDragOver={(e) => onDragOver(e, index)}
            onDragEnter={onDragEnter}
            onDragEnd={onDragEnd}
          >
            <CreationCase
              removeCase={() => updateAmount(battleCase.id, 0)}
              updateAmount={(newAmount) =>
                updateAmount(battleCase.id, newAmount)
              }
              amount={battleCase.amount}
              addCase={addCase}
              _case={battleCase}
              type="create"
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default CreateBattle;
