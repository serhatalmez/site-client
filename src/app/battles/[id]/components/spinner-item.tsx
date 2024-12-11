import { twMerge } from "tailwind-merge";

import type { ICaseSkin } from "@/features/battles/types";
import type { ICase } from "@/features/reward/types";

// SpinnerItem.tsx
interface SpinnerItemProps {
  item: ICaseSkin;
  index: number;
  currentTile: number;
  winningItem: ICaseSkin | null;
  winningTile: number;
  transitionGold: boolean;
  activateItems: number;
  currentCrate: ICase;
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
  currentCrate,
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
        <RegularSpinItem
          item={item}
          index={index}
          currentTile={currentTile}
          winningItem={winningItem}
          winningTile={winningTile}
          activateItems={activateItems}
          currentCrate={currentCrate}
          seat={seat}
        />
      )}
    </div>
  );
};
