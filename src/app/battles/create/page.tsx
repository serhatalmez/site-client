/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import { useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/Button";

import { Toggle } from "@/components/Toggle";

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

import "@/app/battles/create/page.scss";
import { EModalType } from "@/contexts/ModalContext/constants";
import { useRouter } from "next/navigation";

const CreateBattle = () => {
  const router = useRouter();
  const { selectedCases, setSelectedCases, createBattle } = useBattleContext();
  const { toggleModal } = useModalContext();

  const [hoverIndex, setHoverIndex] = useState<number | null>(null);
  const [selectedVersus, setSelectedVersus] = useState<EBattlePlayerMode>(
    EBattlePlayerMode.ONE_V_ONE
  );
  const [selectedMode, setSelectedMode] = useState<EBattleMode>(
    EBattleMode.NORMAL
  );
  const [totalRounds, setTotalRounds] = useState(0);
  const [totalCost, setTotalCost] = useState(0);
  const [draggedCase, setDraggedCase] = useState<ICase | null>(null);
  const [goldenSpin, setGoldenSpin] = useState(false);
  const [isPrivate, setIsPrivate] = useState(false);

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
        console.log(res.id);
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

    const updatedCases = [...selectedCases];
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
    <div className="create-battle">
      <div className="header">
        <div>
          <Link href="/battles">
            <Button>EXIT CREATION</Button>
          </Link>
          <div className="settings-cell mobile-cell">
            <span className="tag">Private Battle</span>
            <div>
              <Toggle toggle={isPrivate} handleToggle={handleToggle} />
            </div>
          </div>
        </div>
        <div>
          <span>
            <span className="gradient-primary">{totalRounds}</span>
            <span>ROUNDS</span>
          </span>
          <span>
            <span className="gradient-primary">
              <Image
                src="/assets/img/app/chips.svg"
                width={16}
                height={16}
                alt="coins"
              />
              {totalCost.toFixed(2)}
            </span>
            <span>JOIN COST</span>
          </span>
          <Button type="primary" onClick={onCreateBattle}>
            Create Battle
          </Button>
        </div>
      </div>
      <div className="settings">
        <div className="settings-row">
          <div className="settings-cell">
            <span className="tag">Players</span>
            <div className="settings-cell-group">
              {Object.values(EBattlePlayerMode).map((option) => (
                <Button
                  key={option.toString()}
                  onClick={() => setSelectedVersus(option)}
                  className={selectedVersus === option ? "selected-versus" : ""}
                >
                  {BattlePlayerModeTexts[option]}
                </Button>
              ))}
            </div>
          </div>
          <div className="settings-cell">
            <span className="tag">Gamemode</span>
            <div className="settings-cell-group">
              {Object.values(EBattleMode).map((option) => (
                <Button
                  key={option.toString()}
                  onClick={() => setSelectedMode(option)}
                  className={selectedMode === option ? "selected-mode" : ""}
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
          <div className="settings-cell">
            <span className="tag">Private Battle</span>
            <div>
              <Toggle toggle={isPrivate} handleToggle={handleToggle} />
            </div>
          </div>
        </div>
      </div>
      <div className="battle-cases">
        <div
          className="add-case"
          onClick={() => toggleModal(EModalType.CASE_SELECTOR, "open")}
        >
          <Button>
            <PlusIcon />
          </Button>
          <span>Add Case</span>
        </div>
        {selectedCases.map((battleCase, index) => (
          <div
            key={`cases-${index}`}
            draggable
            onDragStart={(e) => onDragStart(e, index)}
            onDragOver={(e) => onDragOver(e, index)}
            onDragEnter={onDragEnter}
            onDragEnd={onDragEnd}
            className={`draggable-case ${
              hoverIndex === index ? "drag-over" : ""
            }`}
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
