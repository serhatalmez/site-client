import React from "react";
import { Info, Settings, Target, Percent } from "lucide-react";
import { Modal } from "@/components/Modal";
import { useModalContext } from "@/contexts/ModalContext";
import { EModalType } from "@/contexts/ModalContext/constants";

const PlinkoInfoModal = () => {
  const { openedModals, toggleModal } = useModalContext();

  const gameInfo = {
    title: "Plinko",
    description:
      "Experience Plinko with customizable difficulty levels. Choose between different risk levels, each offering unique multiplier ranges. Adjust the number of rows to fine-tune your gaming experience.",
    features: [
      { icon: Settings, text: "Adjustable Difficulty" },
      { icon: Target, text: "Multiple Risk Levels" },
      { icon: Percent, text: "Variable Multipliers" },
    ],
    difficulties: [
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
    ],
    rules: [
      "Select your preferred difficulty level to determine potential multipliers",
      "Choose the number of rows to adjust the multiplier ranges",
      "Higher difficulties offer larger maximum multipliers but lower minimum values",
      "More rows increase the possible multiplier variations",
    ],
    settings: [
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
  };

  return (
    <Modal
      isOpen={openedModals.PLINKO_INFO === true}
      onClose={() => toggleModal(EModalType.PLINKO_INFO, "close")}
      title={
        <div className="flex items-center gap-3">
          <div className="rounded-md bg-gold-main p-2">
            <Info className="h-5 w-5 text-dark-main" />
          </div>
          <h3 className="text-lg font-bold text-white-b">{gameInfo.title}</h3>
        </div>
      }
    >
      <div className="space-y-6 bg-dark-secondary p-6">
        {/* Description & Features */}
        <div className="space-y-4">
          <p className="text-sm leading-relaxed text-gray-t">
            {gameInfo.description}
          </p>

          {/* Features */}
          <div className="grid grid-cols-3 gap-2 pt-2">
            {gameInfo.features.map((feature, index) => (
              <div
                key={index}
                className="flex items-center gap-2 rounded-md bg-dark-main p-2 transition-colors duration-200 hover:bg-gray-secondary"
              >
                <feature.icon className="h-4 w-4 text-gold-main" />
                <span className="text-xs text-white-b">{feature.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Difficulty Levels */}
        <div className="grid grid-cols-3 gap-3">
          {gameInfo.difficulties.map((difficulty, index) => (
            <div
              key={index}
              className="rounded-md border border-gray-light bg-dark-main p-3 text-center transition-colors duration-200 hover:border-gold-main"
            >
              <p className="mb-1 text-sm font-bold text-gold-main">
                {difficulty.name}
              </p>
              <p className="mb-2 text-xs text-gray-t">
                {difficulty.description}
              </p>
            </div>
          ))}
        </div>

        {/* Settings */}
        <div className="grid grid-cols-3 gap-3">
          {gameInfo.settings.map((setting, index) => (
            <div
              key={index}
              className="rounded-md border border-gray-light bg-dark-main p-3 transition-colors duration-200 hover:border-gold-main"
            >
              <p className="mb-1 text-sm font-bold text-gold-main">
                {setting.name}
              </p>
              <p className="text-xs text-gray-t">{setting.description}</p>
            </div>
          ))}
        </div>

        {/* Rules */}
        <div className="rounded-md border border-gray-light bg-dark-main p-4">
          <h4 className="mb-3 text-sm font-medium text-gold-main">
            How to Play
          </h4>
          <div className="space-y-2">
            {gameInfo.rules.map((rule, index) => (
              <div key={index} className="group flex items-start gap-2">
                <div className="mt-2 h-1.5 w-1.5 rounded-full bg-gold-main transition-all duration-200 group-hover:bg-gold-main/80" />
                <p className="text-sm text-gray-t transition-colors duration-200 group-hover:text-white-b">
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
