"use client";

import { useEffect, useMemo, useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { CreationCase } from "@/app/battles/create/components/creation-case";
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
import { useBattleContext } from "@/contexts/BattleContext";
import type { ICase } from "@/features/battles/types";
import { useModalStore } from "@/features/modal/store";
import { EModalType } from "@/features/modal/types";

const PRICE_RANGES = [
  "All",
  "500.00+",
  "250.00 - 500.00",
  "100.00 - 250.00",
  "25.00 - 100.00",
  "10.00 - 25.00",
  "5.00 - 10.00",
  "0.50 - 5.00",
];

const SORT_OPTIONS = ["Ascending", "Descending"];

const CaseSelector = () => {
  const [cases, setCases] = useState<ICase[]>([]);

  const { getCases, selectedCases, setSelectedCases } = useBattleContext();

  const { openedModals, toggleModal } = useModalStore(
    useShallow((state) => ({
      openedModals: state.openedModals,
      toggleModal: state.toggleModal,
    })),
  );
  const [nameFilter, setNameFilter] = useState("");
  const [minPrice, setMinPrice] = useState<number | null>(null);
  const [maxPrice, setMaxPrice] = useState<number | null>(null);

  const [sortOrder, setSortOrder] = useState<number>(0);
  const [priceRange, setPriceRange] = useState<number>(0);

  const [displayedCases, setDisplayedCases] = useState<ICase[]>([]);

  const totalCost = useMemo(() => {
    return selectedCases.reduce(
      (acc, _case) => acc + _case.price * (_case.amount ?? 0),
      0,
    );
  }, [selectedCases]);

  const totalRounds = useMemo(() => {
    return selectedCases.reduce((acc, _case) => acc + (_case.amount ?? 0), 0);
  }, [selectedCases]);

  useEffect(() => {
    let filtered = [...cases];

    if (nameFilter) {
      filtered = filtered.filter((skin) =>
        skin.name.toLowerCase().includes(nameFilter.toLowerCase()),
      );
    }

    if (minPrice !== null && minPrice > 0) {
      filtered = filtered.filter((skin) => skin.price >= minPrice);
    }

    if (maxPrice !== null && maxPrice > 0) {
      filtered = filtered.filter((skin) => skin.price <= maxPrice);
    }

    if (sortOrder === 1) {
      filtered = filtered.sort((a, b) => b.price - a.price);
    } else {
      filtered = filtered.sort((a, b) => a.price - b.price);
    }

    setDisplayedCases(filtered);
  }, [cases, nameFilter, sortOrder, minPrice, maxPrice]);

  const handlePriceRange = (rangeIndex: number) => {
    setPriceRange(rangeIndex);

    switch (rangeIndex) {
      case 0:
        setMinPrice(null);
        setMaxPrice(0);
        break;
      case 1:
        setMinPrice(500);
        setMaxPrice(null);
        break;
      case 2:
        setMinPrice(250);
        setMaxPrice(500);
        break;
      case 3:
        setMinPrice(100);
        setMaxPrice(250);
        break;
      case 4:
        setMinPrice(25);
        setMaxPrice(100);
        break;
      case 5:
        setMinPrice(10);
        setMaxPrice(25);
        break;
      case 6:
        setMinPrice(5);
        setMaxPrice(10);
        break;
      case 7:
        setMinPrice(0.5);
        setMaxPrice(5);
        break;
    }
  };

  const updateAmount = (index: number, newAmount: number) => {
    setSelectedCases((prevCases) => {
      const updatedCases = [...prevCases];
      // find the index of the case
      const caseIndex = updatedCases.findIndex(
        (caseItem) => caseItem.id === index,
      );
      // update the amount
      updatedCases[caseIndex].amount = newAmount;

      return updatedCases;
    });
  };

  const addCase = (newCrate: ICase) => {
    // UPDATE CASE AMOUNT TO 1

    setSelectedCases((prev) => {
      const updatedCases = [...prev];

      const caseIndex = updatedCases.findIndex(
        (caseItem) => caseItem.id === newCrate.id,
      );

      if (caseIndex === -1) {
        updatedCases.push({ ...newCrate, amount: 1 });
        return updatedCases;
      }

      updatedCases[caseIndex].amount = 1;

      return updatedCases;
    });
  };

  useEffect(() => {
    if (openedModals.CASE_SELECTOR === false) {
      setCases([]);
    } else {
      getCases().then((cases) => {
        setCases(cases);
      });
    }
  }, [getCases, openedModals.CASE_SELECTOR]);

  return (
    <Modal
      isOpen={openedModals.CASE_SELECTOR === true}
      onClose={() => toggleModal(EModalType.CASE_SELECTOR, "close")}
      className="max-w-[1000px]"
      title="Select your cases"
    >
      <div className="flex w-full flex-col items-center">
        {/* TOP FILTER PANEL */}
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
              value={nameFilter}
              onChange={(e) => setNameFilter(e.target.value)}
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
              onValueChange={(value) => handlePriceRange(parseInt(value))}
              defaultValue={priceRange.toString()}
              value={priceRange.toString()}
            >
              <SelectTrigger>
                <SelectValue placeholder="Price Range" />
              </SelectTrigger>
              <SelectContent>
                {PRICE_RANGES.map((range, index) => (
                  <SelectItem key={range} value={index.toString()}>
                    <div className="flex flex-row items-center gap-2">
                      {<Icons.Coin />}
                      <span className="truncate">{range}</span>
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
              onValueChange={(value) => setSortOrder(parseInt(value))}
              defaultValue={sortOrder.toString()}
              value={sortOrder.toString()}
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
        {/* CASES GRID */}
        <div className="md:h-[500px relative my-4 grid h-[650px] w-full grid-cols-battle-cases justify-center gap-8 overflow-y-auto overflow-x-hidden pl-4 max-md:grid-cols-2 max-md:gap-2 max-md:pl-0">
          {displayedCases.map((battleCase) => (
            <CreationCase
              key={battleCase.id}
              amount={
                selectedCases.find((caseItem) => caseItem.id === battleCase.id)
                  ?.amount
              }
              type="modal"
              updateAmount={(newAmount: number) =>
                updateAmount(battleCase.id, newAmount)
              }
              removeCase={() => updateAmount(battleCase.id, 0)}
              addCase={() => addCase(battleCase)}
              _case={battleCase}
            />
          ))}
        </div>
        {/* BOTTOM CONFIRMATION PANEL */}
        <div className="absolute bottom-0 z-10 w-full flex-col justify-between border-t border-t-white/10 bg-dark-secondary p-4 md:relative md:flex md:flex-row">
          <div className="mb-4 flex w-full justify-between gap-8 md:mb-0 md:justify-normal">
            <div className="flex items-center gap-2">
              <span className="text-sm font-thin text-white/50">Join cost</span>
              <span className="flex items-center gap-1 font-bold text-gold-main">
                <Icons.Coin className="size-6" />
                {totalCost.toFixed(2)}
              </span>
            </div>

            <div className="flex items-center gap-2">
              <span className="text-sm font-thin text-white/50">Rounds</span>
              <span className="font-bold text-gold-main">
                {totalRounds.toFixed(0)}
              </span>
            </div>
          </div>

          <div className="flex w-full gap-2 md:w-auto">
            <Button
              variant="secondary"
              onClick={() => {
                setCases(cases.map((caseItem) => ({ ...caseItem, amount: 0 })));
                setSelectedCases([]);
                setDisplayedCases([]);
                setMinPrice(null);
                setMaxPrice(null);
                setSortOrder(0);
                setPriceRange(0);
                setNameFilter("");
              }}
            >
              Clear Selection
            </Button>
            <Button
              shadows={"gold"}
              className="w-full md:w-32"
              onClick={() => toggleModal(EModalType.CASE_SELECTOR, "close")}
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
