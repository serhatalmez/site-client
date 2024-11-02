/* eslint-disable react-hooks/exhaustive-deps */
"use client";

import React, { useMemo, useState, useEffect } from "react";
import { motion } from "framer-motion";
import Link from "next/link";

import { DropDown } from "@/components/DropDown";

import BattleTile from "@/app/battles/components/Tile/BattleTile";

import { ICaseBattle } from "@/features/battles/types";
import { useBattleContext } from "@/contexts/BattleContext";
import { useSocketContext } from "@/contexts/SocketContext";
import { Icons } from "@/constants/icons";
import { Button } from "@/components/ui/button";

// Define the sort options
type SortOption = "Latest" | "Oldest" | "Price Desc" | "Price Asc";

const Battles = () => {
  const { socket } = useSocketContext();
  const { getActiveBattles } = useBattleContext();

  const [activeBattles, setActiveBattles] = useState<ICaseBattle[]>([]);
  const [sortOption, setSortOption] = useState<string>("Latest");
  const sortBy = ["Latest", "Price Desc", "Price Asc", "Oldest"];

  const updateBattle = (battle: ICaseBattle) => {
    console.log(battle);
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
    <div className="flex flex-col items-center px-24 w-full">
      {/* Battles top panel */}
      <div className="flex w-full items-center justify-between mt-8">
        <div className="flex items-center gap-3.5 font-normal text-base text-white bg-dark-secondary py-1.5 px-2.5 rounded-md border border-gray-17">
          <Icons.BattlesGold className="w-4 h-4" />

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
            <Button shadows={"gold"}>Create Battle</Button>
          </Link>
        </div>
      </div>

      <div className="bg-[#141414] w-full h-[1px] my-6"></div>

      {/* Battles List */}
      <div className="w-full">
        {sortedBattles.map((battle, index) => (
          <motion.div
            key={`battle-${battle.id}`}
            initial={{ opacity: 0, y: -30 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <BattleTile battle={battle} />
          </motion.div>
        ))}
      </div>
    </div>
  );
};

export default Battles;
