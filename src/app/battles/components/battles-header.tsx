"use client";

import { Trans } from "@lingui/react";
import { Trans as TransMacro } from "@lingui/react/macro";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useEffect, useState } from "react";
import { twMerge } from "tailwind-merge";
import { useShallow } from "zustand/react/shallow";

import { Tabs } from "@/components/tabs";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
} from "@/components/ui/select";
import { useAppStore } from "@/features/app/store";
import { SORT_OPTIONS } from "@/features/battles/constants";
import type { SortOption } from "@/features/battles/types";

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

  const [SortIcon, setSortIcon] = useState(
    () => SORT_OPTIONS[currentSort].icon,
  );

  useEffect(() => {
    setSortIcon(SORT_OPTIONS[currentSort].icon);
  }, [currentSort]);

  const handleTabChange = (index: number) => {
    if (onTabChange) {
      onTabChange(index);
    }
  };

  return (
    <div className="flex size-full justify-between rounded max-md:flex-col max-md:gap-3 md:items-center">
      <div
        className={twMerge(
          "left relative z-10 flex w-full flex-col gap-4 md:flex-row md:items-center",
          !me && "max-md:hidden",
        )}
      >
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

        <div className="hidden items-center gap-2 font-medium text-foreground md:flex">
          {currentIndex === BattleTab.ACTIVE && (
            <>
              <span>
                {" "}
                <TransMacro id="battle.header.active">
                  Active Battles
                </TransMacro>
              </span>
              <span className="text-[#F0F2F5]">{totalBattles}</span>
            </>
          )}
        </div>
      </div>

      <div className="flex gap-2 max-md:w-full">
        <div className="flex gap-2 max-md:w-full">
          <Select
            value={currentSort}
            onValueChange={(value) => setCurrentSort(value as SortOption)}
          >
            <SelectTrigger
              size="sm-icon"
              icon={SortIcon ? <SortIcon className="size-5" /> : null}
            />

            <SelectContent>
              {Object.entries(SORT_OPTIONS).map(([key, option]) => (
                <SelectItem key={key} value={key}>
                  <Trans id={option.nameId} message={option.nameDefault} />
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <div className="pointer-events-none absolute -top-3 right-12 z-0 hidden -rotate-12 md:block">
            <Image
              src="/assets/summer/Floater.webp"
              alt="Floater decoration"
              width={42}
              height={33}
              className=""
            />
          </div>

          <Button
            variant={"default"}
            size={"sm"}
            onClick={() => router.push("/battles/create")}
            className="w-full md:w-36"
          >
            <TransMacro id="battle.header.create">Create Battle</TransMacro>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default BattlesHeader;
