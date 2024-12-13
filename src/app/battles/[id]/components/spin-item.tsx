import { motion } from "framer-motion";
import Image from "next/image";
import { twMerge } from "tailwind-merge";

import AnimatedNumber from "@/components/animated-number";
import { Icons } from "@/constants/icons";
import type { ICase, ICaseSkin } from "@/features/battles/types";
import { getPriceColor } from "@/utils/price-to-color";

interface SpinItemProps {
  item: ICaseSkin;
  index: number;
  currentTile: number;
  winningItem: ICaseSkin | null;
  winningTile: number;
  activateItems: number;
  currentCase: ICase;
  seat: number;
}

export const SpinItem: React.FC<SpinItemProps> = ({
  item,
  index,
  currentTile,
  winningItem,
  winningTile,
  activateItems,
  currentCase,
  seat,
}) => {
  const isActive = currentTile === index && index > activateItems;
  const isWinningTile = winningItem && index === winningTile;
  const itemColor = getPriceColor(item.price, currentCase.skins);

  return (
    <div className="relative flex h-full items-center justify-center">
      {/* Item Image */}
      {item.imageUrl && (
        <Image
          src={item.imageUrl}
          alt="skin"
          className={twMerge(
            "absolute z-10 w-[140px] transition-all duration-300 ease-in-out",
            item.name !== "GOLD" && "z-10 w-[140px]",
            isActive && "scale-125",
            isWinningTile &&
              "invert-(0.02) absolute z-10 rotate-3 scale-150 brightness-125",
          )}
          width={item.name === "GOLD" ? 72 : 172}
          height={item.name === "GOLD" ? 72 : 110}
        />
      )}

      {/* Background Vector */}
      <Icons.CsgoldVector
        className="mask-me-down absolute z-[-1] h-[100px] w-full brightness-150"
        style={{ color: itemColor }}
      />
      <Icons.CsgoldVector
        className="absolute z-[-1] h-[100px] w-full opacity-50 blur-md brightness-150"
        style={{ color: itemColor }}
      />

      {/* Winning Item Display */}
      {isWinningTile && (
        <motion.div
          id={`winning-item-${seat}`}
          className="absolute z-10 flex w-full flex-col items-center justify-center font-bold text-white opacity-0"
          initial={{ y: 0, opacity: 0 }}
          animate={{ y: 40, opacity: 1 }}
        >
          <span className="w-[200px] overflow-hidden truncate text-white">
            {winningItem.name}
          </span>
          <span className="flex items-center justify-center gap-2 text-base text-primary">
            <Icons.Coin />
            <AnimatedNumber value={winningItem.price} />
          </span>
        </motion.div>
      )}
    </div>
  );
};
