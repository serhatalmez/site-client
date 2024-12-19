"use client";

import { AnimatePresence, motion } from "framer-motion";

import type { ICaseBattle } from "@/features/battles/types";

import BattleTile from "./battle-tile";

interface BattlesListProps {
  battles: ICaseBattle[];
}

export function BattlesList({ battles }: BattlesListProps) {
  return (
    <AnimatePresence mode="popLayout">
      <motion.div
        className="flex w-full flex-col gap-3"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.3 }}
      >
        {battles.map((battle, index) => (
          <motion.div
            key={`battle-${battle.id}`}
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: index * 0.05,
              duration: 0.5,
              ease: "easeOut",
              type: "spring",
              stiffness: 60,
            }}
            layout
            layoutId={`battle-${battle.id}`}
          >
            <BattleTile battle={battle} />
          </motion.div>
        ))}
      </motion.div>
    </AnimatePresence>
  );
}
