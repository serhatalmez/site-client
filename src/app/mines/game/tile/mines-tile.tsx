import React from "react";
import { motion } from "motion/react";

import DiamondsShadow from "@/icons/diamonds_shadow.svg";
import { cn } from "@/lib/utils";
import { iconMap } from "./tile-styles";

type MinesTileProps = {
  isMine: boolean;
  onClick: () => void;
  isRevealed: boolean;
  isPending: boolean;
  roundEnded?: boolean;
  index?: number;
};

function MinesTile({
  isMine,
  onClick,
  isRevealed,
  isPending,
  roundEnded,
  index,
}: MinesTileProps) {
  const type = isRevealed ? (isMine ? "crab" : "fish") : "logo";

  return (
    <div
      className={cn(
        `group aspect-square translate-y-0 cursor-pointer transition duration-200 hover:-translate-y-[2px] active:translate-y-1`,
        isRevealed &&
          "cursor-default hover:-translate-y-0 active:translate-y-0",
      )}
      onClick={() => {
        if (!isRevealed && !isPending) {
          onClick();
        }
      }}
    >
      <div
        className={cn(
          `relative isolate size-full aspect-square rounded-[12.5%] p-4`,
          isRevealed && "shadow-none",
          isRevealed &&
            !isMine &&
            "bg-[radial-gradient(71.81%_71.81%_at_50%_0%,#428D3D_0%,#71E42A_100%)]",
          isRevealed &&
            isMine &&
            "bg-[radial-gradient(71.81%_71.81%_at_50%_0%,#F7685B_0%,#9B3C3C_100%)]",
        )}
      >
        <motion.div
          animate={
            isRevealed ? { scale: 1, opacity: 1 } : { scale: 0.3, opacity: 0 }
          }
          transition={{
            duration: 0.12,
            ease: "easeInOut",
            delay: roundEnded ? index! * 0.02 : 0,
          }}
          className={cn("size-full flex items-center justify-center z-[20]")}
        >
          {iconMap[type]}
        </motion.div>
        <motion.div
          className={cn(
            `absolute z-10 flex size-full items-center justify-center transition-[filter] duration-300 rounded-[12.5%] group-hover:brightness-125 top-0 left-0 bg-[radial-gradient(71.81%_71.81%_at_50%_0%,#303942_0%,#242B32_100%)]`,
            !isRevealed && "shadow-[0px_5px_0px_#303942]",
          )}
          initial={false}
          variants={{
            normal: {
              scale: [1],
              opacity: 1,
              transition: {
                duration: 0.2,
                delay: index! * 0.01,
                ease: "easeInOut",
              },
            },
            pending: {
              scale: [1.025, 1.05, 1.025],
              transition: {
                repeat: Infinity,
              },
            },
            revealed: {
              scale: [1.1, 1.3],
              opacity: [1, 0],
              transition: {
                duration: 0.3,
                delay: roundEnded ? index! * 0.02 : 0,
              },
            },
          }}
          animate={isPending ? "pending" : isRevealed ? "revealed" : "normal"}
          transition={{
            duration: 0.3,
          }}
        />
      </div>
    </div>
  );
}

export default MinesTile;
