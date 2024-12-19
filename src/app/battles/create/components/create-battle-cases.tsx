"use client";

import { Plus } from "lucide-react";
import { useEffect, useState } from "react";
import { useShallow } from "zustand/react/shallow";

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

  return (
    <>
      <CaseSelector />
      <div className="grid size-full grid-cols-battle-cases items-center gap-4 transition-all max-md:grid-cols-2 max-md:gap-2">
        <div
          className="relative z-10 flex h-[290px] w-full flex-col items-center justify-center gap-2 rounded-md border border-gray-secondary bg-dark-secondary transition"
          onClick={() => openModal("open")}
        >
          <div className="flex cursor-pointer flex-col items-center justify-center gap-2 text-foreground transition-all hover:text-gold-main">
            <Plus />

            <span>Add Case</span>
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
    </>
  );
}
