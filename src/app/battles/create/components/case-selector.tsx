"use client";

import { useQuery } from "@tanstack/react-query";
import { memo, useCallback, useMemo, useRef, useState } from "react";
import { useShallow } from "zustand/react/shallow";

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
  priceRange: number,
  sortOrder: number,
) => {
  const { min, max } = PRICE_RANGES[priceRange];
  const nameLower = nameFilter.toLowerCase();

  return cases
    .filter((skin) => {
      if (nameFilter && !skin.name.toLowerCase().includes(nameLower))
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
        <span className="text-sm font-thin text-white/50">Join cost</span>
        <span className="flex items-center gap-1 font-bold text-gold-main">
          <Icons.Coin className="size-4" />
          {commafy(totalCost)}
        </span>
      </div>
      <div className="flex items-center gap-2">
        <span className="text-sm font-thin text-white/50">Rounds</span>
        <span className="font-bold text-gold-main">{totalRounds}</span>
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

  // Use refs for filter values to prevent unnecessary re-renders
  const filterRef = useRef<{
    nameFilter: string;
    priceRange: number;
    sortOrder: number;
  }>({
    nameFilter: "",
    priceRange: 0,
    sortOrder: 0,
  });

  // Force re-render when filters change
  const [, forceUpdate] = useState({});

  const updateFilter = useCallback(
    <K extends keyof typeof filterRef.current>(
      key: K,
      value: (typeof filterRef.current)[K],
    ) => {
      filterRef.current[key] = value;
      forceUpdate({});
    },
    [],
  );

  // Memoize filtered cases
  const filteredCases = useMemo(
    () =>
      filterCases(
        cases,
        filterRef.current.nameFilter,
        filterRef.current.priceRange,
        filterRef.current.sortOrder,
      ),
    // eslint-disable-next-line react-hooks/exhaustive-deps
    [cases, filterRef.current],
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

  const resetFilters = useCallback(() => {
    filterRef.current = {
      nameFilter: "",
      priceRange: 0,
      sortOrder: 0,
    };

    forceUpdate({});
  }, []);

  const selectedCasesMap = useMemo(
    () =>
      Object.fromEntries(selectedCases.map((item) => [item.id, item.amount])),
    [selectedCases],
  );

  return (
    <Modal
      isOpen={isOpen}
      onClose={closeModal}
      className="max-w-[1000px]"
      title="Select your cases"
    >
      <div className="flex w-full flex-col items-center">
        <div className="mt-3 flex w-full gap-4 px-4">
          <div className="flex w-1/2 flex-col gap-1 md:w-full">
            <Label
              htmlFor="search"
              variant="private"
              className="w-fit text-white"
            >
              Search
            </Label>
            <Input
              type="text"
              id="search"
              placeholder="e.g. Hellfire"
              value={filterRef.current.nameFilter}
              onChange={(e) => updateFilter("nameFilter", e.target.value)}
              className="input w-full"
              autoComplete="off"
            />
          </div>

          <div className="flex w-1/2 flex-col gap-1">
            <Label
              htmlFor="price-range"
              variant="private"
              className="w-fit text-white"
            >
              Price Range
            </Label>
            <Select
              onValueChange={(value) =>
                updateFilter("priceRange", parseInt(value))
              }
              value={filterRef.current.priceRange.toString()}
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
            <Label
              htmlFor="sort-order"
              variant="private"
              className="w-fit text-white"
            >
              Sort Order
            </Label>
            <Select
              onValueChange={(value) =>
                updateFilter("sortOrder", parseInt(value))
              }
              value={filterRef.current.sortOrder.toString()}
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

        <div className="md:h-[500px relative my-4 grid h-[650px] w-full grid-cols-battle-cases justify-center gap-8 overflow-y-auto overflow-x-hidden pl-4 max-md:grid-cols-2 max-md:gap-2 max-md:pl-0">
          {filteredCases.map((battleCase) => (
            <CreationCase key={battleCase.id} content={battleCase} />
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
            <Button
              shadows="gold"
              className="w-full md:w-32"
              onClick={() => closeModal()}
            >
              Confirm
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export { CaseSelector };
