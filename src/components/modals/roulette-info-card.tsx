"use client";
import { Info, Shield, Sparkles, Timer } from "lucide-react";
import React from "react";
import { useShallow } from "zustand/react/shallow";

import { Modal } from "@/components/modal";
import { useModalStore } from "@/features/modal/store";
import { EModalType } from "@/features/modal/types";

const RouletteInfoModal = () => {
  const { openedModals, toggleModal } = useModalStore(
    useShallow((state) => ({
      openedModals: state.openedModals,
      toggleModal: state.toggleModal,
    })),
  );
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
                className="flex items-center gap-2 rounded-md border border-gray-b bg-dark-secondary p-2"
              >
                <feature.icon className="size-4 text-gold-main" />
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
              className="rounded-md border border-gray-b bg-dark-secondary p-4 text-center"
            >
              <p className="mb-1 text-xs text-gray-t">{mult.name}</p>
              <p className="text-lg font-bold text-gold-main">{mult.value}</p>
            </div>
          ))}
        </div>

        {/* Rules */}
        <div className="rounded-md border border-gray-b bg-dark-secondary p-4">
          <h4 className="mb-3 text-sm font-medium text-gold-main">
            Game Rules
          </h4>
          <div className="space-y-2">
            {gameInfo.rules.map((rule, index) => (
              <div
                key={index}
                className="group flex cursor-pointer items-start gap-2"
              >
                <div className="mt-2 size-1.5 rounded-full bg-gold-main transition-all duration-200 group-hover:bg-gold-main/80" />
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
