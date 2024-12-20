import Image from "next/image";
import { twMerge } from "tailwind-merge";

interface GoldenSpinItemProps {
  index: number;
  winningTile: number;
  currentTile: number;
  activateItems: number;
  highlightItem: boolean;
}

export const GoldenSpinItem: React.FC<GoldenSpinItemProps> = ({
  index,
  winningTile,
  currentTile,
  activateItems,
  highlightItem,
}) => {
  const isWinningTransition = highlightItem && index === winningTile;
  const isActive = currentTile === index && index > activateItems;

  if (isWinningTransition) {
    return (
      <div className="relative flex size-[140px] items-center justify-center overflow-hidden">
        <div className="gold-spin absolute scale-125" />
      </div>
    );
  }

  return (
    <div className="relative flex h-full items-center justify-center">
      <Image
        src="https://cdn.csgold.bet/assets/v2/battle/golden_spin.webp"
        alt="gold"
        className={twMerge(
          "w-[140px] transition-all duration-500 ease-in-out",
          isActive && "scale-125",
        )}
        width={172}
        height={172}
      />
    </div>
  );
};
