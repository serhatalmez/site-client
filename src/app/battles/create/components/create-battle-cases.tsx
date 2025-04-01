"use client";

import { useEffect, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { Icons } from "@/constants/icons";
import { useBattlesStore } from "@/features/battles/store";
import type { ICase } from "@/features/battles/types";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";

import { CaseSelector } from "./case-selector";
import { CreationCase } from "./creation-case";

export function CreateBattleCases() {
  const selectedCases = useBattlesStore(
    useShallow((state) => state.selectedCases),
  );

  const { openModal } = useModal(EModalType.CASE_SELECTOR);

  const [draggedCase, setDraggedCase] = useState<ICase | null>(null);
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

  const [hoverOnButton, setHoverOnButton] = useState(false);
  const handleMouseEnter = () => {
    setHoverOnButton(true);
  };
  const handleMouseLeave = () => {
    setHoverOnButton(false);
  };

  return (
    <div className="flex w-full flex-col gap-4">
      <div className="font-medium text-[#707689]">Cases</div>
      <div className="flex w-full flex-row justify-between">
        <CaseSelector />
        <div className="grid size-full grid-cols-battle-cases items-center gap-4 transition-all max-md:grid-cols-2 max-md:gap-2">
          <div
            className="relative z-10 flex h-[250px] w-full cursor-pointer flex-col items-center justify-center gap-2 rounded border border-transparent"
            onClick={() => openModal("open")}
            style={
              hoverOnButton
                ? {
                    background: `radial-gradient(73% 54.75% at 4.67% 0%, #292C38 0%, #1C1E28 100%)`,
                    borderColor: "#313643",
                  }
                : {
                    background: `radial-gradient(73% 54.75% at 4.67% 0%, #1E212C 0%, #181A22 100%)`,
                  }
            }
            onMouseEnter={handleMouseEnter}
            onMouseLeave={handleMouseLeave}
          >
            <div className="flex cursor-pointer flex-col items-center justify-center gap-2 text-gray-extra-light">
              <Icons.PlusFilled className="size-8" />
              <div className="text-sm font-medium text-[#707689]">
                Add Cases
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
              <CreationCase content={battleCase} />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
