import "intersection-observer";

import { AnimatePresence } from "framer-motion";
import { useEffect, useRef } from "react";
// @ts-expect-error Types missing
import { useIsVisible } from "react-is-visible";
import { twMerge } from "tailwind-merge";

import type { ICase, ICaseSkin } from "@/features/battles/types";

import { GoldenSpinItem } from "./gold-spin-item";
import { SpinItem } from "./spin-item";

// SpinnerItem.tsx

interface SpinnerItemProps {
  item: ICaseSkin;
  winningItem: ICaseSkin | null;
  currentCase: ICase;
  highlightItem: boolean;
  seat: number;
  // isActive: boolean;
  onUpdate: () => void;
  id: string;
}

export const SpinnerItem = ({
  item,
  winningItem,
  currentCase,
  highlightItem,
  seat,
  // isActive,
  id,
  onUpdate,
}: SpinnerItemProps) => {
  const nodeRef = useRef<HTMLDivElement>(null);
  const isVisible = useIsVisible(nodeRef);

  useEffect(() => {
    if (isVisible) {
      onUpdate();
    }
  }, [isVisible]);

  return (
    <AnimatePresence>
      <div
        id={id}
        ref={nodeRef}
        className={twMerge(
          "!min-w-[172px] !min-h-[150px] relative transition-scale duration-300 ease-in-out opacity-40",
        )}
      >
        {isVisible && (
          <>
            {item.id === -1 ? (
              <GoldenSpinItem highlightItem={highlightItem} isActive={true} />
            ) : (
              <SpinItem
                item={item}
                highlightItem={highlightItem}
                winningItem={highlightItem ? winningItem : null}
                currentCase={currentCase}
                seat={seat}
                isActive={true}
              />
            )}
          </>
        )}
      </div>
    </AnimatePresence>
  );
};
