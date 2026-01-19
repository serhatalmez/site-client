"use client";

import { Trans } from "@lingui/react";
import { Trans as TransMacro } from "@lingui/react/macro";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { twMerge } from "tailwind-merge";
import { useShallow } from "zustand/react/shallow";

import { ConfigurableSnow } from "@/components/snow-assets";
import { Tabs } from "@/components/tabs";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import { useAppStore } from "@/features/app/store";
import {
  BATTLE_LIST_SORT_OPTIONS,
  CASE_SORT_OPTIONS,
} from "@/features/battles/constants";
import { settings } from "@/utils/settings";
import { StaticOptionSelect } from "@/components/static-option-select";
import GameHeader from "@/components/game-header";
import { GameType } from "@/features/site/types";

enum BattleTab {
  ACTIVE = 0,
  HISTORY = 1,
}

const BattlesHeader = ({
  totalBattles,
  currentSort,
  setCurrentSort,
  onTabChange,
  currentIndex = 0,
}: {
  totalBattles: number;
  currentSort: SortOption;
  setCurrentSort: (sort: SortOption) => void;
  onTabChange?: (tabIndex: number) => void;
  currentIndex?: number;
}) => {
  const router = useRouter();

  const { me } = useAppStore(useShallow((state) => ({ me: state.me })));

  const handleTabChange = (index: number) => {
    if (onTabChange) {
      onTabChange(index);
    }
  };

  return (
    <div className="flex flex-col gap-4">
      <GameHeader game={GameType.CASE_BATTLES} hideRight />
      <div className="flex size-full justify-between max-md:flex-col max-md:gap-3 md:items-center">
        <div
          className={twMerge(
            "left relative z-10 flex w-full flex-col gap-4 md:flex-row md:items-center",
            !me && "max-md:hidden",
          )}
        >
          {settings.eventMode === "xmas" && (
            <ConfigurableSnow
              variant="2" // center
              size="small"
              className="hidden 2xl:block absolute !w-16 top-1 left-28 z-50 -translate-y-1/2"
            />
          )}
          {me && (
            <Tabs
              tabs={[
                {
                  name: (
                    <TransMacro id="battle.header.battles">Battles</TransMacro>
                  ),
                },
                {
                  name: (
                    <TransMacro id="battle.header.history">History</TransMacro>
                  ),
                },
              ]}
              defaultIndex={BattleTab.ACTIVE}
              currentIndex={currentIndex}
              onTabChange={handleTabChange}
              buttonClassName="min-w-20"
              containerClassName="max-md:w-full"
              tabsClassName="max-md:w-full"
              showContent={false}
            />
          )}
        </div>

        <div className="flex gap-2 max-md:w-full">
          <div className="flex gap-2 max-md:w-full">
            <StaticOptionSelect
              options={BATTLE_LIST_SORT_OPTIONS}
              value={currentSort}
              onChange={(value) => setCurrentSort(value)}
            />

            <Button
              variant={"green"}
              onClick={() => router.push("/battles/create")}
              className="w-full"
            >
              <TransMacro id="battle.header.create">Create Battle</TransMacro>
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BattlesHeader;
