"use client";
import React from "react";
import { Info, Sparkles, Timer, Shield } from "lucide-react";
import { Modal } from "@/components/Modal";
import { useModalContext } from "@/contexts/ModalContext";
import { EModalType } from "@/contexts/ModalContext/constants";

const RouletteInfoModal = () => {
  const { openedModals, toggleModal } = useModalContext();

  const gameInfo = {
    title: "Classic Roulette",
    description:
      "Experience the thrill of our premium online roulette, featuring instant results and provably fair technology.",
    features: [
      { icon: Timer, text: "25 Second Rounds" },
      { icon: Shield, text: "Provably Fair" },
      { icon: Sparkles, text: "Transparent History" },
    ],
    rules: [
      "Minimum bet: 0.10 coins. Maximum bet varies by bet type",
      "Roulette wheel with numbers 0-36",
      "Winning bets are paid out based on the odds of the bet type",
    ],
    multipliers: [
      { name: "Black", value: "2x" },
      { name: "Gold", value: "14x" },
      { name: "White", value: "2x" },
    ],
  };

  return (
    <Modal
      isOpen={openedModals.ROULETTE_INFO === true}
      onClose={() => toggleModal(EModalType.ROULETTE_INFO, "close")}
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

        {/* Multipliers */}
        <div className="grid grid-cols-3 gap-3">
          {gameInfo.multipliers.map((mult, index) => (
            <div
              key={index}
              className="rounded-md border border-gray-light bg-dark-main p-3 text-center transition-colors duration-200 hover:border-gold-main"
            >
              <p className="mb-1 text-xs text-gray-t">{mult.name}</p>
              <p className="text-lg font-bold text-gold-main">{mult.value}</p>
            </div>
          ))}
        </div>

        {/* Rules */}
        <div className="rounded-md border border-gray-light bg-dark-main p-4">
          <h4 className="mb-3 text-sm font-medium text-gold-main">
            Game Rules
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

export default RouletteInfoModal;
