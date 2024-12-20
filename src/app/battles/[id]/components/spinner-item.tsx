import { twMerge } from "tailwind-merge";

import type { ICase, ICaseSkin } from "@/features/battles/types";

import { GoldenSpinItem } from "./gold-spin-item";
import { SpinItem } from "./spin-item";

// SpinnerItem.tsx
interface SpinnerItemProps {
  item: ICaseSkin;
  index: number;
  currentTile: number;
  winningItem: ICaseSkin | null;
  winningTile: number;
  transitionGold: boolean;
  activateItems: number;
  currentCase: ICase;
  highlightItem: boolean;
  seat: number;
}

export const SpinnerItem = ({
  item,
  index,
  currentTile,
  winningItem,
  winningTile,
  transitionGold,
  activateItems,
  currentCase,
  highlightItem,
  seat,
}: SpinnerItemProps) => {
  return (
    <div
      key={`spinner-item-${index}-${seat}`}
      className={twMerge(
        "w-[172px]",
        transitionGold &&
          index === winningTile &&
          "relative flex items-center justify-center",
      )}
    >
      {item.id === -1 ? (
        <GoldenSpinItem
          index={index}
          winningTile={winningTile}
          currentTile={currentTile}
          transitionGold={transitionGold}
          activateItems={activateItems}
        />
      ) : (
        <SpinItem
          item={item}
          index={index}
          currentTile={currentTile}
          winningItem={highlightItem ? winningItem : null}
          winningTile={highlightItem ? winningTile : -1}
          activateItems={activateItems}
          currentCase={currentCase}
          seat={seat}
        />
      )}
    </div>
  );
};
