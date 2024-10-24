"use client";
import Image from "next/image";
import { useEffect, useState } from "react";
import { motion } from "framer-motion";

import { useModalContext } from "@/contexts/ModalContext/ModalContext";
import { EModalType } from "@/contexts/ModalContext/constants";
import { useBattleContext } from "@/contexts/BattleContext";

import { Modal } from "@/components/Modal";
import { Button } from "@/components/Button";

import { CreationCase } from "@/app/battles/create/components/CreationCase";

import { ICase } from "@/features/battles/types";

import "@/app/battles/create/components/CaseSelector/CaseSelector.scss";

const CaseSelector = () => {
  const [cases, setCases] = useState<ICase[]>([]);

  const { getCases, selectedCases, setSelectedCases } = useBattleContext();
  const { openedModals, toggleModal } = useModalContext();

  const [totalCost, setTotalCost] = useState(0);
  const [totalRounds, setTotalRounds] = useState(0);

  // useEffect(() => {
  //   getCases().then((cases) => {
  //     setCases(cases);
  //   });
  //   // eslint-disable-next-line react-hooks/exhaustive-deps
  // }, []);

  useEffect(() => {
    if (selectedCases.length > 0) {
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
  }, [selectedCases]);

  const updateAmount = (index: number, newAmount: number) => {
    setSelectedCases((prevCases) => {
      const updatedCases = [...prevCases];
      updatedCases[index].amount = newAmount;
      return updatedCases;
    });
  };

  const addCase = (newCrate: ICase) => {
    // UPDATE CASE AMOUNT TO 1
    const updatedCases = [...cases];
    const caseIndex = updatedCases.findIndex(
      (caseItem) => caseItem.id === newCrate.id
    );
    updatedCases[caseIndex].amount = 1;
    setSelectedCases(updatedCases);
  };

  useEffect(() => {
    if (openedModals.CASE_SELECTOR === false) {
      setCases([]);
    } else {
      getCases().then((cases) => {
        setCases(cases);
      });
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
          <div className="case-list">
            {cases.map((battleCase, index) => (
              <motion.div
                key={battleCase.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: 20 }}
                transition={{ duration: 0.3 }}
              >
                <CreationCase
                  {...battleCase}
                  type={"modal"}
                  updateAmount={(newAmount: number) =>
                    updateAmount(index, newAmount)
                  }
                  removeCase={() => updateAmount(index, 0)}
                  addCase={() => addCase(battleCase)}
                  crate={battleCase}
                  skins={battleCase.items}
                />
              </motion.div>
            ))}
          </div>
          <div className="wrapper-bottom">
            <div>
              <span>
                <span className="gradient-primary">
                  <Image
                    src="/assets/img/app/chips.svg"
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
