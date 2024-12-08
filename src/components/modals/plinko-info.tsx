import { Info, Percent, Settings, Target } from "lucide-react";
import React from "react";
import { useShallow } from "zustand/react/shallow";

import { Modal } from "@/components/modal";
import { useModalStore } from "@/features/modal/store";
import { EModalType } from "@/features/modal/types";

const PlinkoInfoModal = () => {
  const { openedModals, toggleModal } = useModalStore(
    useShallow((state) => ({
      openedModals: state.openedModals,
      toggleModal: state.toggleModal,
    })),
  );
  const gameInfo = {
    title: "Plinko",
    description:
      "Experience Plinko with customizable difficulty levels. Choose between different risk levels, each offering unique multiplier ranges. Adjust the number of rows to fine-tune your gaming experience.",
    features: [
      { icon: Settings, text: "Adjustable Difficulty" },
      { icon: Target, text: "Multiple Risk Levels" },
      { icon: Percent, text: "Variable Multipliers" },
    ],
    cards: [
      {
        name: "Easy",
        description: "More consistent returns, lower maximum multipliers",
      },
      {
        name: "Medium",
        description: "Balanced risk and reward ratio",
      },
      {
        name: "Hard",
        description: "Highly volatile, maximum potential returns",
      },
      {
        name: "Difficulty",
        description: "Controls the range of possible multipliers",
      },
      {
        name: "Row Count",
        description: "Affects the variance of multiplier outcomes",
      },
      {
        name: "Social Balls",
        description: "Check other users balls dropping in real-time",
      },
    ],
    rules: [
      "Select your preferred difficulty level to determine potential multipliers",
      "Choose the number of rows to adjust the multiplier ranges",
      "Higher difficulties offer larger maximum multipliers but lower minimum values",
      "More rows increase the possible multiplier variations",
    ],
  };

  return (
    <Modal
      isOpen={openedModals.PLINKO_INFO === true}
      onClose={() => toggleModal(EModalType.PLINKO_INFO, "close")}
      title={
        <div className="flex items-center gap-3">
          <div className="rounded-md bg-gold-main p-2">
            <Info className="size-5 text-dark-main" />
          </div>
          <h3 className="text-lg font-bold text-white-b">{gameInfo.title}</h3>
        </div>
      }
    >
      <div className="space-y-2 bg-gray-main p-4">
        {/* Description & Features */}
        <div className="space-y-4">
          <p className="text-sm leading-relaxed text-gray-t">
            {gameInfo.description}
          </p>

          {/* Features */}
          <div className="grid grid-cols-1 gap-2 pt-2 lg:grid-cols-3">
            {gameInfo.features.map((feature, index) => (
              <div
                key={index}
                className="flex items-center justify-center gap-2 rounded-md border border-gray-b bg-dark-secondary p-2 text-center"
              >
                <feature.icon className="size-4 text-gold-main" />
                <span className="text-xs text-white-b">{feature.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Difficulty Levels */}
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
          {gameInfo.cards.map((card, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center rounded-md border border-gray-b bg-dark-secondary p-4 text-center"
            >
              <p className="mb-1 text-sm font-bold text-gold-main">
                {card.name}
              </p>
              <p className="mb-2 text-xs text-gray-t">{card.description}</p>
            </div>
          ))}
        </div>

        {/* Rules */}
        <div className="rounded-md border border-gray-b bg-dark-secondary p-4">
          <h4 className="mb-3 text-sm font-medium text-gold-main">
            How to Play
          </h4>
          <div className="space-y-2">
            {gameInfo.rules.map((rule, index) => (
              <div key={index} className="group flex items-start gap-2">
                <div className="mt-2 size-1.5 rounded-full bg-gold-main transition-all duration-200" />
                <p className="text-sm text-gray-t transition-colors duration-200">
                  {rule}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </Modal>
  );
};

export { PlinkoInfoModal };
