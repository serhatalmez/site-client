"use client";

import { useQuery } from "@tanstack/react-query";
import { memo, useCallback, useEffect, useMemo, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { CASE_TAGS } from "@/components/case-tag-selector";
import { Modal } from "@/components/modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Icons } from "@/constants/icons";
import { useAppStore } from "@/features/app/store";
import { BATTLES_QUERY_KEYS } from "@/features/battles/constants";
import { getCases } from "@/features/battles/domain";
import { useBattlesStore } from "@/features/battles/store";
import type { ICase } from "@/features/battles/types";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";

import { CreationCase } from "./creation-case";

const PRICE_RANGES = [
  { label: "All", min: null, max: null },
  { label: "500.00+", min: 500, max: null },
  { label: "250.00 - 500.00", min: 250, max: 500 },
  { label: "100.00 - 250.00", min: 100, max: 250 },
  { label: "25.00 - 100.00", min: 25, max: 100 },
  { label: "10.00 - 25.00", min: 10, max: 25 },
  { label: "5.00 - 10.00", min: 5, max: 10 },
  { label: "0.50 - 5.00", min: 0.5, max: 5 },
] as const;

const TAG_OPTIONS = {
  ALL_TAGS: { label: "Any Risk", value: "", selectClassName: "" },
  ...CASE_TAGS,
};

const SORT_OPTIONS = [
  {
    label: "Lowest Price",
    icon: <Icons.LowestPrice className="size-4" />,
  },
  {
    label: "Highest Price",
    icon: <Icons.HighestPrice className="size-4" />,
  },
  {
    label: "Newest",
    icon: <Icons.Newest className="size-4" />,
    disabled: true,
  },
  {
    label: "Most Popular",
    icon: <Icons.MostPopular className="size-4" />,
    disabled: true,
  },
];

// Memoized filter function
const filterCases = (
  cases: ICase[],
  nameFilter: string,
  tagFilter: string,
  priceRange: number,
  sortOrder: number,
) => {
  const { min, max } = PRICE_RANGES[priceRange];
  const nameLower = nameFilter.toLowerCase();

  return cases
    .filter((skin) => {
      if (nameFilter && !skin.name.toLowerCase().includes(nameLower))
        return false;
      if (
        tagFilter &&
        !skin.tags.some((tag) =>
          tag.toLowerCase().includes(tagFilter.toLowerCase()),
        )
      )
        return false;
      if (min !== null && skin.price < min) return false;
      if (max !== null && skin.price > max) return false;
      return true;
    })
    .sort((a, b) => (sortOrder === 0 ? a.price - b.price : b.price - a.price));
};

// Memoized summary component
const CaseSummary = memo(
  ({ totalCost, totalRounds }: { totalCost: number; totalRounds: number }) => (
    <div className="flex w-full gap-4 max-md:justify-between xl:gap-8">
      <div className="flex items-center gap-2.5">
        <span className="text-sm text-[#707689]">Rounds</span>
        <span className="font-bold text-white">{totalRounds}</span>
      </div>
      <div className="flex items-center gap-2.5">
        <span className="text-sm text-[#707689]">Join Cost</span>
        <span className="flex items-center gap-2 text-white">
          <Icons.Coin className="size-4" />
          <span className="font-bold">{totalCost.toFixed(2)}</span>
        </span>
      </div>
    </div>
  ),
);

CaseSummary.displayName = "CaseSummary";

const CaseSelector = () => {
  const { selectedCases } = useBattlesStore(
    useShallow((state) => ({
      selectedCases: state.selectedCases,
    })),
  );

  const { me } = useAppStore(
    useShallow((state) => ({
      me: state.me,
    })),
  );

  const playerBalance = me?.wallet.balance || 0;

  const { data: { data: cases } = { data: [] } } = useQuery({
    queryKey: [BATTLES_QUERY_KEYS.GET_CASES],
    queryFn: getCases,
  });

  const { closeModal, isOpen } = useModal(EModalType.CASE_SELECTOR);

  // Replace the useRef for filter values with useState
  const [filters, setFilters] = useState({
    nameFilter: "",
    tagFilter: "",
    priceRange: 0,
    sortOrder: 0,
  });

  // Update the updateFilter function to use setFilters
  const updateFilter = useCallback(
    <K extends keyof typeof filters>(key: K, value: (typeof filters)[K]) => {
      setFilters((prevFilters) => ({ ...prevFilters, [key]: value }));
    },
    [],
  );

  // Automatically set sortOrder to 1 if playerBalance is 1500 or above
  useEffect(() => {
    if (playerBalance >= 1500) {
      setFilters((prevFilters) => ({ ...prevFilters, sortOrder: 1 }));
    }
  }, [playerBalance]);

  // Memoize filtered cases
  const filteredCases = useMemo(
    () =>
      filterCases(
        cases,
        filters.nameFilter,
        filters.tagFilter,
        filters.priceRange,
        filters.sortOrder,
      ),
    [cases, filters],
  );

  // Memoize totals
  const { totalCost, totalRounds } = useMemo(
    () => ({
      totalCost: selectedCases.reduce(
        (acc, _case) => acc + _case.price * (_case.amount ?? 0),
        0,
      ),
      totalRounds: selectedCases.reduce(
        (acc, _case) => acc + (_case.amount ?? 0),
        0,
      ),
    }),
    [selectedCases],
  );

  // Update the resetFilters function to use setFilters
  const resetFilters = useCallback(() => {
    setFilters({
      nameFilter: "",
      tagFilter: "",
      priceRange: 0,
      sortOrder: 0,
    });
  }, []);

  return (
    <Modal
      isOpen={isOpen}
      onClose={() => {
        if (document.activeElement?.role === "combobox") {
          return;
        }
        closeModal();
      }}
      className="max-h-[720px] max-w-[1000px] border-[#313643] bg-gray-secondary"
      title="Select cases"
      titleIcon={<Icons.PlusFilled className="size-5" />}
    >
      <div className="flex flex-col items-center w-full gap-2">
        <div className="flex flex-col w-full gap-4">
          <div className="flex flex-col w-full gap-4">
            <div className="flex flex-col w-full gap-2 md:w-full">
              <Input
                type="search"
                variant={"secondary"}
                id="search"
                icon={<Icons.Search className="size-4" />}
                placeholder="Search for cases..."
                value={filters.nameFilter}
                onChange={(e) => updateFilter("nameFilter", e.target.value)}
                className="input h-10 w-full bg-[#13141B] shadow-none"
                autoComplete="off"
              />
            </div>

            <div className="flex items-center w-full gap-2">
              <div className="flex flex-col w-1/2 gap-3">
                <Label htmlFor="price-range">Risk</Label>
                <Select
                  onValueChange={(value) =>
                    updateFilter("tagFilter", value === "ALL_TAGS" ? "" : value)
                  }
                  value={filters.tagFilter || "ALL_TAGS"}
                >
                  <SelectTrigger
                    variant="battleSortBy"
                    size="sm"
                    className="h-10 shadow-none"
                  >
                    <SelectValue placeholder="Any Risk" />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(TAG_OPTIONS).map(([key, tag]) => (
                      <SelectItem
                        key={key}
                        value={key}
                        className={tag.selectClassName}
                      >
                        <div className="flex flex-row items-center gap-2 ">
                          <span className="truncate">{tag.label}</span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex flex-col w-1/2 gap-3">
                <Label htmlFor="sort-order">Sort By</Label>
                <Select
                  onValueChange={(value) =>
                    updateFilter("sortOrder", parseInt(value))
                  }
                  value={filters.sortOrder.toString()}
                >
                  <SelectTrigger
                    size="sm"
                    className="h-10 shadow-none"
                    variant="battleSortBy"
                  >
                    <SelectValue placeholder="Sort By" />
                  </SelectTrigger>
                  <SelectContent>
                    {SORT_OPTIONS.map((option, index) => (
                      <SelectItem
                        key={option.label}
                        value={index.toString()}
                        icon={option.icon}
                        disabled={option.disabled}
                      >
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>
          </div>
        </div>

        <div className="w-full p-2 rounded bg-dark-secondary">
          <div className="grid justify-center max-h-[420px] max-md:max-h-96 w-full gap-2 overflow-hidden overflow-y-scroll grid-cols-battle-cases max-md:grid-cols-2 max-md:gap-2">
            {filteredCases.map((battleCase) => (
              <CreationCase key={battleCase.id} content={battleCase} />
            ))}
          </div>
        </div>

        <div className="z-30 flex flex-col gap-3 size-full md:flex-row md:justify-between">
          <div className="flex justify-between w-full gap-8 md:justify-normal">
            <CaseSummary totalCost={totalCost} totalRounds={totalRounds} />
          </div>

          <div className="flex items-center w-full h-12 gap-2 md:w-auto">
            <Button
              variant="secondary"
              onClick={resetFilters}
              className="max-md:hidden"
            >
              Clear
            </Button>
            <Button onClick={closeModal} className="max-md:w-full">
              Add Cases
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export { CaseSelector };
