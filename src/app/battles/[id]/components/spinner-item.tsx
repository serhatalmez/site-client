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
  currentCase: ICase;
  highlightItem: boolean;
  seat: number;
  onUpdate: () => void;
  index: number;
}

export const SpinnerItem = ({
  item,
  currentCase,
  highlightItem,
  seat,
  index,
  onUpdate,
}: SpinnerItemProps) => {
  const nodeRef = useRef<HTMLDivElement>(null);
  const isVisible = useIsVisible(nodeRef);

  const wasVisible = useRef(false);

  useEffect(() => {
    if (isVisible && !wasVisible.current) {
      console.log("onUpdate", highlightItem);
      onUpdate();
      wasVisible.current = true;
    } else if (!isVisible) {
      wasVisible.current = false;
    }
  }, [isVisible]);

  return (
    <AnimatePresence>
      <div
        id={`spinner-item-${seat}-${index}`}
        ref={nodeRef}
        className={twMerge(
          "!min-w-[172px] !min-h-[150px] max-md:!min-h-[56px] max-md:!min-w-14 max-md:max-w-14 relative transition-scale duration-300 ease-in-out opacity-40",
        )}
      >
        {isVisible && (
          <>
            {item.id === -1 ? (
              <GoldenSpinItem highlightItem={highlightItem} isActive={true} />
            ) : (
              <SpinItem
                index={index}
                item={item}
                highlightItem={highlightItem}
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
