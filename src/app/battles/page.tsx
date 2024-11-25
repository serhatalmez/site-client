/* eslint-disable react-hooks/exhaustive-deps */

"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import React, { useEffect, useMemo, useState } from "react";

import BattleTile from "@/app/battles/components/Tile/BattleTile";
import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import { useBattleContext } from "@/contexts/BattleContext";
import { useSocketContext } from "@/contexts/SocketContext";
import type { ICaseBattle } from "@/features/battles/types";

// Define the sort options
type SortOption = "Latest" | "Oldest" | "Price Desc" | "Price Asc";

const Battles = () => {
  const { socket } = useSocketContext();
  const { getActiveBattles } = useBattleContext();

  const [activeBattles, setActiveBattles] = useState<ICaseBattle[]>([]);
  const [sortOption, setSortOption] = useState<string>("Latest");
  const sortBy = ["Latest", "Price Desc", "Price Asc", "Oldest"];

  const updateBattle = (battle: ICaseBattle) => {
    setActiveBattles((battles) => {
      const index = battles.findIndex((b) => b.id === battle.id);

      if (index === -1) {
        return [...battles, battle];
      }

      battles[index] = battle;

      return [...battles];
    });
  };

  const addBattle = (battle: ICaseBattle) => {
    setActiveBattles((battles) => {
      return [...battles, battle];
    });
  };

  useEffect(() => {
    socket.on("game:battles:update", updateBattle);
    getActiveBattles().then((battles) => {
      setActiveBattles(battles);
    });

    socket.on("game:battles:create", addBattle);

    return () => {
      socket.off("game:battles:update", updateBattle);
      socket.off("game:battles:create", addBattle);
    };
  }, []);

  // Battle list sorting
  const sortFunctions: Record<
    SortOption,
    (a: ICaseBattle, b: ICaseBattle) => number
  > = {
    Latest: (a, b) =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
    Oldest: (a, b) =>
      new Date(a.createdAt).getTime() - new Date(b.createdAt).getTime(),
    "Price Desc": (a, b) => b.joinCost - a.joinCost,
    "Price Asc": (a, b) => a.joinCost - b.joinCost,
  };

  // Ensure that sortOption is a valid key in sortFunctions
  const sortedBattles = useMemo(() => {
    const sortFunction = sortFunctions[sortOption as SortOption] || (() => 0);

    return [...activeBattles].sort(sortFunction);
  }, [sortOption, activeBattles]);

  return (
    <div className="flex justify-center w-full">
      <div className="flex flex-col items-center w-full px-4 main-padding md:px-8 xl:px-0">
        {/* Battles top panel */}
        <div className="flex items-center justify-between w-full mt-8">
          <div className="flex items-center gap-3.5 rounded-md border border-gray-17 bg-dark-secondary px-2.5 py-1.5 text-base font-normal text-white">
            <Icons.Battles className="size-4 text-primary" />

            <span>
              {activeBattles.length}{" "}
              {activeBattles.length === 1 ? "Battle" : "Battles"}
            </span>
          </div>

          <div className="flex gap-4">
            {/* <DropDown
            options={sortBy}
            placeholder="Sort By"
            onOptionSelected={(option) => setSortOption(option)} // New prop to handle selection
          >
            {sortOption}
          </DropDown> */}
            <Link href="/battles/create">
              <Button shadows="gold" className="w-48">
                Create Battle
              </Button>
            </Link>
          </div>
        </div>

        <div className="w-full h-px my-6 bg-gray-secondary" />

        {/* Battles List */}
        <motion.div 
          className="flex flex-col w-full gap-3"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 0.3 }}
        >
          {sortedBattles.map((battle, index) => (
            <motion.div
              key={`battle-${battle.id}-${index}`}
              initial={{ opacity: 0, y: -30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <BattleTile battle={battle} />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </div>
  );
};

export default Battles;
