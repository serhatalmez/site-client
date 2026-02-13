"use client";

import { Trans } from "@lingui/react/macro";
import { useEffect, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { useBattlesStore } from "@/features/battles/store";
import type { CaseWithSkinsInterface } from "@/features/battles/types";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import PlusFilled from "@/icons/plus_filled.svg";

import { CaseSelector } from "../../../../components/modals/case-selector";
import { CreationCase } from "./creation-case";

export function CreateBattleCases() {
  const selectedCases = useBattlesStore(
    useShallow((state) => state.selectedCases),
  );

  const { openModal } = useModal(EModalType.CASE_SELECTOR);

  const [draggedCase, setDraggedCase] = useState<CaseWithSkinsInterface | null>(
    null,
  );
  const [hoverIndex, setHoverIndex] = useState<number | null>(null);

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
    setHoverIndex(null);
  };

  useEffect(() => {
    const draggedIndex = selectedCases.findIndex(
      (item) => item.id === draggedCase?.id,
    );

    if (draggedIndex !== undefined && hoverIndex !== null) {
      const updatedCases = [...selectedCases];
      const [movedCase] = updatedCases.splice(draggedIndex, 1);
      updatedCases.splice(hoverIndex, 0, movedCase);
      useBattlesStore.setState({ selectedCases: updatedCases });
    }
  }, [draggedCase?.id, hoverIndex, selectedCases]);

  return (
    <div className="flex w-full flex-col gap-3">
      <span className="font-semibold text-sm text-light-3">
        <Trans id="battle.create.cases">Cases</Trans>
      </span>

      <div className="grid grid-cols-[repeat(auto-fill,_minmax(133px,_1fr))] gap-2 sm:grid-cols-[repeat(auto-fill,_minmax(150px,_1fr))] md:grid-cols-[repeat(auto-fill,_minmax(160px,_1fr))]">
        <div
          className="relative z-10 flex w-full cursor-pointer flex-col items-center justify-center rounded-lg h-[253.5px] bg-dark-1 hover:bg-light-5 transition-all"
          onClick={() => openModal("open")}
        >
          <div className="flex cursor-pointer flex-col items-center justify-center gap-2 text-light-4">
            <PlusFilled className="size-8" />
            <div className="text-sm font-semibold text-light-4">
              <Trans id="battle.create.add_cases">Add Cases</Trans>
            </div>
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
            <CreationCase content={battleCase} draggable={true} />
          </div>
        ))}
      </div>
    </div>
  );
}
