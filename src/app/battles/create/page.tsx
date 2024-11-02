/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";

import { useModalContext } from "@/contexts/ModalContext/ModalContext";

import PlusIcon from "@/assets/icons/plus.svg";

import { ICase, ICreateBattleCase } from "@/features/battles/types";

import { useBattleContext } from "@/contexts/BattleContext/BattleContext";

import { CreationCase } from "@/app/battles/create/components/CreationCase";

import {
  BattleModeIcons,
  BattleModeTexts,
  BattlePlayerModeTexts,
  EBattleMode,
  EBattlePlayerMode,
} from "@/features/battles/constants";

import { EModalType } from "@/contexts/ModalContext/constants";
import { useRouter } from "next/navigation";
import { Icons } from "@/constants/icons";
import { Box } from "@/components/Box";
import { twMerge } from "tailwind-merge";
import { Switch } from "@/components/ui/switch";

const CreateBattle = () => {
  const router = useRouter();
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
  const { toggleModal, openedModals } = useModalContext();

  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const [totalRounds, setTotalRounds] = useState(0);
  const [totalCost, setTotalCost] = useState(0);
  const [draggedCase, setDraggedCase] = useState<ICase | null>(null);
  const [goldenSpin, setGoldenSpin] = useState(false);

  const onCreateBattle = () => {
    const battleCases = selectedCases.map((item) => ({
      id: item.id,
      amount: item.amount,
    })) as ICreateBattleCase[];

    createBattle(
      battleCases,
      selectedVersus,
      selectedMode,
      goldenSpin,
      isPrivate
    ).then((res) => {
      if (res && res.id) {
        router.push(`/battles/${res.id}`);
      }
    });
  };

  useEffect(() => {
    setTotalRounds(
      selectedCases.reduce(
        (acc, curr) => acc + (curr.amount ? curr.amount : 0),
        0
      )
    );
    setTotalCost(
      selectedCases.reduce(
        (acc, curr) =>
          acc +
          (curr.amount && curr.price ? curr.price * curr.amount : curr.price),
        0
      )
    );
  }, [selectedCases]);

  useEffect(() => {
    const draggedIndex = selectedCases.findIndex(
      (item) => item.id === draggedCase?.id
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
    return () => {
      setSelectedCases([]);
    };
  }, []);

  return (
    <div className="flex flex-col items-center mt-8 w-full px-4 md:px-8 xl:px-24">
      <div className="flex flex-col gap-4 lg:flex-row items-center justify-between w-full">
        <div className="flex justify-between items-center lg:justify-normal w-full lg:w-auto">
          <Link href="/battles">
            <Button className="px-4" variant={"secondary"}>
              Back
            </Button>
          </Link>
          <div className="flex flex-col gap-1 items-end md:hidden">
            <p className="text-white">Private Battle</p>
            <div>
              <Switch checked={isPrivate} onCheckedChange={handleToggle} />
            </div>
          </div>
        </div>
        <div className="flex justify-between lg:justify-normal w-full lg:w-auto gap-8">
          <div className="flex flex-col text-center lg:text-end">
            <span className="text-gold-main">{totalRounds}</span>
            <span className="text-white/50 text-sm">Rounds</span>
          </div>
          <div className="flex flex-col text-center lg:text-end">
            <span className="text-gold-main flex items-center justify-end">
              <Icons.Coin className="w-[18px] h-[18px] mr-1.5" />
              {totalCost.toFixed(2)}
            </span>
            <span className="text-white/50 text-sm">Join Cost</span>
          </div>
          <Button shadows={"gold"} className="ml-2" onClick={onCreateBattle}>
            Create Battle
          </Button>
        </div>
      </div>
      <Box className="flex w-full h-auto mt-8 p-3">
        <div className="w-full grid grid-cols-auto lg:grid-cols-3x-auto gap-4 items-center">
          <div className="flex flex-col items-start gap-2">
            <p className="text-white">Players</p>
            <div className="w-full flex items-center gap-2">
              {Object.values(EBattlePlayerMode).map((option) => (
                <Button
                  key={option.toString()}
                  onClick={() => setSelectedVersus(option)}
                  variant={"secondary"}
                  className={twMerge(
                    "w-full lg:w-24",
                    selectedVersus !== option
                      ? "bg-gray-secondary/50"
                      : " text-white"
                  )}
                >
                  {BattlePlayerModeTexts[option]}
                </Button>
              ))}
            </div>
          </div>
          <div className="flex flex-col items-start gap-2">
            <p className="text-white">Gamemode</p>
            <div className="w-full flex items-center gap-2">
              {Object.values(EBattleMode).map((option) => (
                <Button
                  variant={"secondary"}
                  key={option.toString()}
                  onClick={() => setSelectedMode(option)}
                  className={twMerge(
                    "w-full lg:w-24",
                    selectedMode !== option
                      ? "bg-gray-secondary/50"
                      : " text-white"
                  )}
                >
                  {
                    <Image
                      src={BattleModeIcons[option]}
                      alt="Battle Mode Icons"
                      width={12}
                      height={12}
                    />
                  }
                  {BattleModeTexts[option]}
                </Button>
              ))}
            </div>
          </div>
          <div className="flex-col items-end gap-2 hidden lg:flex">
            <p className="text-white">Private Battle</p>
            <div>
              <Switch checked={isPrivate} onCheckedChange={handleToggle} />
            </div>
          </div>
        </div>
      </Box>
      <div className="grid grid-cols-battle-cases gap-6 mt-6 w-full transition-all items-center">
        <div
          className="flex flex-col items-center justify-center w-[210px] h-[270px] border border-gray-17 bg-dark-secondary rounded-md"
          onClick={() => toggleModal(EModalType.CASE_SELECTOR, "open")}
        >
          <div className="flex flex-col items-center justify-center gap-2">
            <Button variant={"secondary"} size={"icon"}>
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
            className="w-[210px] h-[270px]"
          >
            <CreationCase
              {...battleCase}
              removeCase={() => updateAmount(battleCase.id, 0)}
              updateAmount={(newAmount) =>
                updateAmount(battleCase.id, newAmount)
              }
              crate={battleCase}
              addCase={addCase}
              //@ts-ignore
              skins={battleCase.items}
            />
          </div>
        ))}
      </div>
    </div>
  );
};

export default CreateBattle;
