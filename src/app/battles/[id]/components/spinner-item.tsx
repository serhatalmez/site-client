import "intersection-observer";

import { AnimatePresence } from "framer-motion";
import { useRef } from "react";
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
}

export const SpinnerItem = ({
  item,
  winningItem,
  currentCase,
  highlightItem,
  seat,
}: SpinnerItemProps) => {
  const nodeRef = useRef<HTMLDivElement>(null);
  const isVisible = useIsVisible(nodeRef);

  return (
    <AnimatePresence>
      <div
        ref={nodeRef}
        className={twMerge("w-[172px] !min-h-[150px] relative")}
      >
        {isVisible && (
          <>
            {item.id === -1 ? (
              <GoldenSpinItem highlightItem={highlightItem} />
            ) : (
              <SpinItem
                item={item}
                highlightItem={highlightItem}
                winningItem={highlightItem ? winningItem : null}
                currentCase={currentCase}
                seat={seat}
              />
            )}
          </>
        )}
      </div>
    </AnimatePresence>
  );
};
