"use client";
import Image from "next/image";
import { useEffect, useState, useCallback } from "react";
import { motion } from "framer-motion";

import { useModalContext } from "@/contexts/ModalContext/ModalContext";
import { EModalType } from "@/contexts/ModalContext/constants";
import { useBattleContext } from "@/contexts/BattleContext";

import { Modal } from "@/components/Modal";
import { Button } from "@/components/Button";

import { CreationCase } from "@/app/battles/create/components/CreationCase";

import { ICase } from "@/features/battles/types";

import "@/app/battles/create/components/CaseSelector/CaseSelector.scss";
import { DropDown } from "@/components/DropDown";

const CaseSelector = () => {
  const [cases, setCases] = useState<ICase[]>([]);

  const { getCases, selectedCases, setSelectedCases } = useBattleContext();
  const { openedModals, toggleModal } = useModalContext();

  const [totalCost, setTotalCost] = useState(0);
  const [totalRounds, setTotalRounds] = useState(0);
  const [nameFilter, setNameFilter] = useState("");
  const [minPrice, setMinPrice] = useState<number | null>(null);
  const [maxPrice, setMaxPrice] = useState<number | null>(null);
  const [sortOrder, setSortOrder] = useState<"Ascending" | "Descending" | null>(
    "Ascending"
  );
  const [priceRange, setPriceRange] = useState<string>("All");
  const [displayedCases, setDisplayedCases] = useState<ICase[]>([]);

  useEffect(() => {
    let filtered = cases;

    if (nameFilter) {
      filtered = filtered.filter((skin) =>
        skin.name.toLowerCase().includes(nameFilter.toLowerCase())
      );
    }

    setDisplayedCases(filtered);
  }, [cases, nameFilter]);

  useEffect(() => {
    let filtered = [...displayedCases];

    if (sortOrder === "Descending") {
      filtered = filtered.sort((a, b) => b.price - a.price);
    } else {
      filtered = filtered.sort((a, b) => a.price - b.price);
    }

    setDisplayedCases(filtered);
  }, [cases, sortOrder]);

  useEffect(() => {
    let filtered = cases;

    if (minPrice !== null && minPrice > 0) {
      filtered = filtered.filter((skin) => skin.price >= minPrice);
    }

    if (maxPrice !== null && maxPrice > 0) {
      filtered = filtered.filter((skin) => skin.price <= maxPrice);
    }

    setDisplayedCases(filtered);
  }, [cases, minPrice, maxPrice]);

  useEffect(() => {});

  const handlePriceRange = (range: string) => {
    setPriceRange(range);
    switch (range) {
      case "All":
        setMinPrice(null);
        setMaxPrice(0);
        break;
      case "500.00+":
        setMinPrice(500);
        setMaxPrice(null);
        break;
      case "250.00 - 500.00":
        setMinPrice(250);
        setMaxPrice(500);
        break;
      case "100.00 - 250.00":
        setMinPrice(100);
        setMaxPrice(250);
        break;
      case "25.00 - 100.00":
        setMinPrice(25);
        setMaxPrice(100);
        break;
      case "10.00 - 25.00":
        setMinPrice(10);
        setMaxPrice(25);
        break;
      case "5.00 - 10.00":
        setMinPrice(5);
        setMaxPrice(10);
        break;
      case "0.50 - 5.00":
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
        (caseItem) => caseItem.id === index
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
        (caseItem) => caseItem.id === newCrate.id
      );
      console.log(caseIndex);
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
        if (sortOrder === "Descending") {
          cases = cases.sort((a, b) => b.price - a.price);
        } else {
          cases = cases.sort((a, b) => a.price - b.price);
        }

        setDisplayedCases(cases);
      });

      if (selectedCases.length > 0) {
        console.log(selectedCases);

        setTotalCost(
          selectedCases.reduce(
            (acc, curr) => acc + curr.price * (curr.amount || 0),
            0
          )
        );

        setTotalRounds(
          selectedCases.reduce((acc, curr) => acc + (curr.amount || 0), 0)
        );
      }
    }
  }, [openedModals.CASE_SELECTOR]);

  return (
    <div className="case-selector-container">
      <Modal
        className="case-selector-modal"
        isOpen={openedModals.CASE_SELECTOR === true}
        onClose={() => toggleModal(EModalType.CASE_SELECTOR, "close")}
        title={"Select cases"}
      >
        <div className="create-battle-modal">
          <div className="case-selector-filters">
            <div className="input-group gradient-border">
              <label className="gradient-border">Case Name</label>
              <input
                type="text"
                placeholder="Search for cases..."
                value={nameFilter}
                onChange={(e) => setNameFilter(e.target.value)}
              />
            </div>
            <DropDown
              options={[
                "All",
                "500.00+",
                "250.00 - 500.00",
                "100.00 - 250.00",
                "25.00 - 100.00",
                "10.00 - 25.00",
                "5.00 - 10.00",
                "0.50 - 5.00",
              ]}
              placeholder="Price Range"
              onOptionSelected={handlePriceRange}
              showChevron={true}
              className="price-range-dropdown"
            >
              {priceRange}
            </DropDown>
            <DropDown
              options={["Ascending", "Descending"]}
              placeholder="Rows"
              onOptionSelected={(order) =>
                setSortOrder(order as "Ascending" | "Descending")
              }
              showChevron={true}
            >
              {sortOrder}
            </DropDown>
          </div>
          <div className="case-list">
            {displayedCases.map((battleCase, index) => (
              <motion.div
                key={battleCase.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.3 }}
              >
                <CreationCase
                  {...battleCase}
                  amount={
                    selectedCases.find(
                      (caseItem) => caseItem.id === battleCase.id
                    )?.amount
                  }
                  type={"modal"}
                  updateAmount={(newAmount: number) =>
                    updateAmount(battleCase.id, newAmount)
                  }
                  removeCase={() => updateAmount(battleCase.id, 0)}
                  addCase={() => addCase(battleCase)}
                  crate={battleCase}
                  skins={battleCase.skins}
                />
              </motion.div>
            ))}
          </div>
          <div className="wrapper-bottom">
            <div>
              <span>
                <span className="gradient-primary">
                  <Image
                    src="/assets/img/app/coin.svg"
                    width={16}
                    height={16}
                    alt="coins"
                  />
                  {totalCost.toFixed(2)}
                </span>
                <span>JOIN COST</span>
              </span>
              <span>
                <span className="gradient-primary">{totalRounds}</span>
                <span>ROUNDS</span>
              </span>
            </div>
            <div className="buttons">
              <Button
                onClick={() => {
                  setCases(
                    cases.map((caseItem) => ({ ...caseItem, amount: 0 }))
                  );
                  setSelectedCases([]);
                  setDisplayedCases([]);
                  setPriceRange("All");
                  setMinPrice(null);
                  setMaxPrice(null);
                  setSortOrder("Ascending");
                  setNameFilter("");
                }}
              >
                CLEAR SELECTION
              </Button>
              <Button
                type="primary"
                onClick={() => toggleModal(EModalType.CASE_SELECTOR, "close")}
              >
                CONFIRM
              </Button>
            </div>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export { CaseSelector };
