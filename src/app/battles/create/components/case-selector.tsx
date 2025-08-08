"use client";

import { Trans } from "@lingui/react/macro";
import { useQuery } from "@tanstack/react-query";
import { useCallback, useEffect, useMemo, useState } from "react";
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
import { useAppStore } from "@/features/app/store";
import { BATTLES_QUERY_KEYS, TAG_OPTIONS } from "@/features/battles/constants";
import { getCases } from "@/features/battles/domain";
import { useBattlesStore } from "@/features/battles/store";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import Coin from "@/icons/coin.svg";
import HighestPrice from "@/icons/highest_price.svg";
import LowestPrice from "@/icons/lowest_price.svg";
import MostPopular from "@/icons/most_popular.svg";
import Newest from "@/icons/newest.svg";
import PlusFilled from "@/icons/plus_filled.svg";
import Search from "@/icons/search.svg";

import { CreationCase } from "./creation-case";
import filterCases from "./filter-cases";

const SORT_OPTIONS = [
  {
    label: (
      <Trans id="battles.case.selector.sort.price.asc">Lowest Price</Trans>
    ),
    icon: <LowestPrice className="size-4" />,
  },
  {
    label: (
      <Trans id="battles.case.selector.sort.price.desc">Highest Price</Trans>
    ),
    icon: <HighestPrice className="size-4" />,
  },
  {
    label: <Trans id="battles.case.selector.sort.newest">Newest</Trans>,
    icon: <Newest className="size-4" />,
    disabled: true,
  },
  {
    label: (
      <Trans id="battles.case.selector.sort.most_popular">Most Popular</Trans>
    ),
    icon: <MostPopular className="size-4" />,
    disabled: true,
  },
];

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

  const [filters, setFilters] = useState({
    nameFilter: "",
    tagFilter: "",
    priceRange: 0,
    sortOrder: 0,
  });

  const updateFilter = useCallback(
    <K extends keyof typeof filters>(key: K, value: (typeof filters)[K]) => {
      setFilters((prevFilters) => ({ ...prevFilters, [key]: value }));
    },
    [],
  );

  useEffect(() => {
    if (playerBalance >= 1500) {
      setFilters((prevFilters) => ({ ...prevFilters, sortOrder: 1 }));
    }
  }, [playerBalance]);

  const filteredCases = useMemo(
    () =>
      filterCases(
        cases ?? [],
        filters.nameFilter,
        filters.tagFilter,
        filters.priceRange,
        filters.sortOrder,
      ),
    [cases, filters],
  );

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
    setFilters({
      nameFilter: "",
      tagFilter: "",
      priceRange: 0,
      sortOrder: 0,
    });
  }, []);

  const handleTagFilterChange = (value: string) => {
    updateFilter("tagFilter", value === "ALL_TAGS" ? "" : value);
  };

  const handleSortOrderChange = (value: string) => {
    updateFilter("sortOrder", parseInt(value));
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={() => {
        if (document.activeElement?.role === "combobox") {
          return;
        }
        closeModal();
      }}
      className="flex w-full items-center gap-6 rounded border-[#313643] bg-dark-1 p-6 sm:w-fit"
      titleIcon={<PlusFilled className="size-5" />}
    >
      <div className="flex size-full flex-col items-center gap-3">
        <div className="flex w-full flex-col gap-3">
          <div className="flex w-full flex-col gap-4">
            <div className="flex w-full flex-col gap-2 md:w-full">
              <Input
                type="search"
                variant={"secondary"}
                id="search"
                icon={<Search className="size-4" />}
                placeholder={
                  <Trans id="case.sel.search.placeholder">
                    Search for cases...
                  </Trans>
                }
                value={filters.nameFilter}
                onChange={(e) => updateFilter("nameFilter", e.target.value)}
                className="input h-10 w-full bg-[#13141B] shadow-none"
                autoComplete="off"
              />
            </div>

            <div className="flex w-full items-center gap-2">
              <div className="flex w-1/2 flex-col gap-3">
                <Label htmlFor="price-range">
                  {" "}
                  <Trans id="case.selector.risk">Risk</Trans>
                </Label>
                <Select
                  onValueChange={handleTagFilterChange}
                  value={filters.tagFilter || "ALL_TAGS"}
                >
                  <SelectTrigger
                    variant="battleSortBy"
                    size="sm"
                    className="h-10 shadow-none"
                  >
                    <SelectValue
                      placeholder={<Trans id="any.risk">Any Risk</Trans>}
                    />
                  </SelectTrigger>
                  <SelectContent>
                    {Object.entries(TAG_OPTIONS).map(([key, tag]) => (
                      <SelectItem
                        key={key}
                        value={key}
                        className={tag.selectClassName}
                      >
                        <div className="flex flex-row items-center gap-2 ">
                          <span className="truncate">
                            <Trans id={tag.labelId}>{tag.labelDefault}</Trans>
                          </span>
                        </div>
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="flex w-1/2 flex-col gap-3">
                <Label htmlFor="sort-order">
                  {" "}
                  <Trans id="sort.by">Sort By</Trans>
                </Label>
                <Select
                  onValueChange={handleSortOrderChange}
                  value={filters.sortOrder.toString()}
                >
                  <SelectTrigger
                    size="sm"
                    className="h-10 shadow-none"
                    variant="battleSortBy"
                  >
                    <SelectValue
                      placeholder={<Trans id="sort.by">Sort By</Trans>}
                    />
                  </SelectTrigger>
                  <SelectContent>
                    {SORT_OPTIONS.map((option, index) => (
                      <SelectItem
                        key={index}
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
        <div className="w-full flex-1 overflow-y-scroll rounded bg-dark-2 p-2">
          <div
            className="grid grid-cols-2 gap-3 overflow-hidden  overflow-y-scroll sm:h-[424px] sm:w-[640px] 
          sm:grid-cols-[repeat(auto-fill,_minmax(150px,_1fr))] md:grid-cols-[repeat(auto-fill,_minmax(150px,_1fr))]"
          >
            {filteredCases.map((battleCase) => (
              <CreationCase key={battleCase.id} content={battleCase} />
            ))}
          </div>
        </div>
        <div className="bg-0 z-30 flex w-full flex-col gap-0 sm:flex-row md:justify-between">
          <div className="flex w-full  justify-center gap-8 max-sm:mb-2">
            <div className="flex w-full gap-4  xl:gap-8">
              <div className="flex items-center gap-2.5">
                <span className="text-sm text-[#707689]">
                  {" "}
                  <Trans id="case.selector.rounds">Rounds</Trans>
                </span>
                <span className="font-bold text-white">{totalRounds}</span>
              </div>
              <div className="flex items-center gap-2.5">
                <span className="text-sm text-[#707689]">
                  {" "}
                  <Trans id="case.selector.joinCost">Join Cost</Trans>
                </span>
                <span className="flex items-center gap-2 text-white">
                  <Coin className="size-4" />
                  <span className="font-bold">{totalCost.toFixed(2)}</span>
                </span>
              </div>
            </div>
          </div>

          <div className="flex h-12 w-auto items-center gap-2 max-sm:mt-2 sm:h-12">
            <Button
              variant="secondary"
              onClick={resetFilters}
              className="hidden sm:block"
            >
              <Trans id="case.selector.clear">Clear</Trans>
            </Button>
            <Button onClick={closeModal} className=" f h-10 w-full ">
              <Trans id="case.selector.addCases">Add Cases</Trans>
            </Button>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export { CaseSelector };
