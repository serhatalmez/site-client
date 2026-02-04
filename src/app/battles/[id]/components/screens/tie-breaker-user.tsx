import Image from "next/image";
import { motion } from "framer-motion";

import {
  getPlayerModeTieStyles,
  getPlayerModeTileColor,
} from "@/app/battles/utils/color-utils";
import { LevelArea } from "@/components/level-area";
import type { BattlePlayerMode } from "@/features/battles/constants";
import type { TieBreakerUserInterface } from "@/features/battles/types";
import { cn } from "@/lib/utils";
import { formatName } from "@/utils/format-name";

import { TILE_WIDTH } from "./og-post-game";

export interface TieBreakerUserProps {
  user: TieBreakerUserInterface;
  mode: BattlePlayerMode;
  displayWinner: boolean;
  ref?: React.Ref<HTMLDivElement>;
}

const TieBreakerUser = ({
  user,
  mode,
  displayWinner,
  ref,
}: TieBreakerUserProps) => {
  return (
    <motion.div
      ref={ref}
      className={cn(
        "flex h-[72px] w-[120px] items-center justify-center relative align-middle",
        getPlayerModeTieStyles(mode, user.seat),
      )}
      style={{
        width:
          user.repeatCount > 1
            ? `${TILE_WIDTH * user.repeatCount}px`
            : `${TILE_WIDTH}px`,
      }}
      initial={{
        scale: 1,
        filter: "blur(0px) brightness(1)",
      }}
      animate={{
        scale: user.isWinner && displayWinner ? 1.05 : 1,
        filter:
          user.isWinner && displayWinner
            ? "blur(0px) brightness(1.2)"
            : "blur(0px) brightness(1)",
      }}
      transition={{
        duration: 0.4,
        ease: [0.08, 0.82, 0.17, 1],
      }}
    >
      <motion.div
        className={cn(
          "absolute z-20 h-full border-b-2 border-transparent",
          getPlayerModeTieStyles(mode, user.seat),
        )}
        initial={{ width: 0, filter: "blur(0px)" }}
        animate={{
          width: user.isWinner && displayWinner ? "2000px" : "0px",
          boxShadow:
            user.isWinner && displayWinner
              ? `0px 0px 32px 10px ${getPlayerModeTileColor(mode, user.seat)}80`
              : "none",
          filter:
            user.isWinner && displayWinner
              ? "blur(0px) brightness(1.4)"
              : "blur(0px) brightness(1)",
        }}
        transition={{
          duration: 0.7,
          ease: [0.1, -0.1, 0.25, 1], // Same easing as unified spinner main animation
        }}
      />

      <div className="flex items-center gap-3">
        <motion.div
          initial={{ scale: 1, filter: "blur(0px)" }}
          animate={{
            scale: user.isWinner && displayWinner ? 1.15 : 1,
            filter:
              user.isWinner && displayWinner
                ? "blur(0px) brightness(1.3)"
                : "blur(0px) brightness(1)",
          }}
          transition={{
            duration: 0.4,
            ease: [0.08, 0.82, 0.17, 1],
            delay: user.isWinner && displayWinner ? 0.1 : 0,
          }}
        >
          <Image
            src={
              user.avatar ||
              "https://cdn.csgold.bet/assets/v2/battle/bot-profile.svg"
            }
            alt="Avatar"
            width={32}
            height={32}
            className={cn(
              "z-10 size-8 rounded-full",
              user.isWinner && "z-[25]",
            )}
          />
        </motion.div>
        {displayWinner && user.isWinner && (
          <motion.div
            initial={{
              opacity: 0,
              x: -10,
              scale: 0.8,
              filter: "blur(2px)",
            }}
            animate={{
              opacity: 1,
              x: 0,
              scale: 1,
              filter: "blur(0px)",
            }}
            transition={{
              duration: 0.6,
              ease: [0.08, 0.82, 0.17, 1],
              delay: 0.2,
            }}
            className={cn(
              "z-10 flex items-center gap-2 text-sm font-semibold text-light-1",
              user.isWinner && "z-[25]",
            )}
          >
            <motion.div
              initial={{ y: -12, opacity: 0 }}
              animate={{ y: 0, opacity: 1 }}
              transition={{
                duration: 0.4,
                ease: [0.08, 0.82, 0.17, 1],
                delay: 0.3,
              }}
            >
              {user && formatName(user.seat, user.id, user.username)}
            </motion.div>
            <motion.div
              initial={{ y: 12, opacity: 0, scale: 0.8 }}
              animate={{ y: 0, opacity: 1, scale: 1 }}
              transition={{
                duration: 0.4,
                ease: [0.08, 0.82, 0.17, 1],
                delay: 0.4,
              }}
            >
              <LevelArea
                level={user.currentLevel.Level || 0}
                rank={
                  user.role === "BOT" ? "Gladiator" : user.currentLevel.Tier
                }
                role={user.role === "BOT" ? "BOT" : user.role}
                size={"sm"}
              />
            </motion.div>
          </motion.div>
        )}
      </div>
    </motion.div>
  );
};

export default TieBreakerUser;
