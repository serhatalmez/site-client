"use client";

import { useQuery } from "@tanstack/react-query";
import { memo, useCallback, useMemo, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { CaseTagSelector } from "@/components/case-tag-selector";
import { Modal } from "@/components/modal";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Icons } from "@/constants/icons";
import { BATTLES_QUERY_KEYS } from "@/features/battles/constants";
import { getCases } from "@/features/battles/domain";
import { useBattlesStore } from "@/features/battles/store";
import type { ICase } from "@/features/battles/types";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import { commafy } from "@/utils/commafy";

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

const SORT_OPTIONS = ["Ascending", "Descending"] as const;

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
    <div className="flex items-center gap-8">
      <div className="flex items-center gap-2">
        <span className="text-sm text-white/50">Join cost</span>
        <span className="flex items-center gap-1 font-bold">
          <Icons.Coin className="size-4" />
          {commafy(totalCost)}
        </span>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-sm text-white/50">Rounds</span>
        <span className="font-bold">{totalRounds}</span>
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
      onClose={closeModal}
      className="max-w-[1000px]"
      title="Select your cases"
    >
      <div className="flex w-full flex-col items-center">
        <div className="mt-2 flex w-full flex-col gap-4">
          <div className="flex w-full gap-4 px-4">
            <div className="flex w-1/2 flex-col gap-1 md:w-full">
              <Label htmlFor="search" className="w-fit text-white">
                Search
              </Label>
              <Input
                type="text"
                id="search"
                placeholder="e.g. Hellfire"
                value={filters.nameFilter}
                onChange={(e) => updateFilter("nameFilter", e.target.value)}
                className="input w-full"
                autoComplete="off"
              />
            </div>

            <div className="flex w-1/2 flex-col gap-1">
              <Label htmlFor="price-range" className="w-fit text-white">
                Price Range
              </Label>
              <Select
                onValueChange={(value) =>
                  updateFilter("priceRange", parseInt(value))
                }
                value={filters.priceRange.toString()}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Price Range" />
                </SelectTrigger>
                <SelectContent>
                  {PRICE_RANGES.map((range, index) => (
                    <SelectItem key={range.label} value={index.toString()}>
                      <div className="flex flex-row items-center gap-2">
                        <Icons.Coin />
                        <span className="truncate">{range.label}</span>
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div className="flex w-1/2 flex-col gap-1">
              <Label htmlFor="sort-order" className="w-fit text-white">
                Sort Order
              </Label>
              <Select
                onValueChange={(value) =>
                  updateFilter("sortOrder", parseInt(value))
                }
                value={filters.sortOrder.toString()}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Sort Order" />
                </SelectTrigger>
                <SelectContent>
                  {SORT_OPTIONS.map((option, index) => (
                    <SelectItem key={option} value={index.toString()}>
                      {option}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>
          </div>
          <div className="flex w-full gap-4 px-4">
            <CaseTagSelector
              selectedTag={filters.tagFilter}
              setSelectedTag={(tag) => updateFilter("tagFilter", tag)}
            />
          </div>
        </div>

        <div className="md:h-[500px relative mt-4 grid h-[650px] w-full grid-cols-battle-cases justify-center gap-4 overflow-y-auto overflow-x-hidden pl-4 max-md:grid-cols-2 max-md:gap-2 max-md:pl-0">
          {filteredCases.map((battleCase) => (
            <CreationCase key={battleCase.id} content={battleCase} lightBg />
          ))}
        </div>

        <div className="absolute bottom-0 z-10 w-full flex-col justify-between border-t border-t-white/10 bg-dark-secondary p-4 md:relative md:flex md:flex-row">
          <div className="mb-4 flex w-full justify-between gap-8 md:mb-0 md:justify-normal">
            <CaseSummary totalCost={totalCost} totalRounds={totalRounds} />
          </div>

          <div className="flex w-full gap-2 md:w-auto">
            <Button variant="secondary" onClick={resetFilters}>
              Clear Selection
            </Button>
            <Button className="w-full md:w-32" onClick={() => closeModal()}>
              Confirm
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export { CaseSelector };
