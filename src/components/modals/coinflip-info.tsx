import { Info, Shield, Sparkles, Timer } from "lucide-react";
import React from "react";
import { useShallow } from "zustand/react/shallow";

import { Modal } from "@/components/modal";
import { useModalStore } from "@/features/modal/store";
import { EModalType } from "@/features/modal/types";

const CoinFlipInfoModal = () => {
  const { openedModals, toggleModal } = useModalStore(
    useShallow((state) => ({
      openedModals: state.openedModals,
      toggleModal: state.toggleModal,
    })),
  );
  const gameInfo = {
    title: "Coinflip",
    description:
      "Experience the classic game of chance with our provably fair Coin Flip. Place your bet on yellow or silver and watch as fortune unfolds instantly before your eyes.",
    features: [
      { icon: Timer, text: "Bet against other players" },
      { icon: Shield, text: "Provably Fair" },
      { icon: Sparkles, text: "95% RTP" },
    ],
    rules: [
      "Minimum bet: 1 coin. Maximum bet: 500 coins",
      "Choose yellow or silver side of the coin",
      "Win twice your bet (minus 5% fee) on correct prediction",
      "Wait for an opponent to start or call a bot",
    ],
    tips: [
      { name: "Odds", text: "Understand the odds before placing your bet" },
      { name: "Bankroll", text: "Manage your bankroll wisely" },
      {
        name: "Online",
        text: "Bet agains other players for a chance to win big",
      },
    ],
  };

  return (
    <Modal
      isOpen={openedModals.COINFLIP_INFO === true}
      onClose={() => toggleModal(EModalType.COINFLIP_INFO, "close")}
      title={
        <div className="flex items-center gap-3">
          <div className="rounded-md bg-gold-main p-2">
            <Info className="size-5 text-dark-main" />
          </div>
          <h3 className="text-lg font-bold text-white-b">{gameInfo.title}</h3>
        </div>
      }
    >
      <div className="space-y-2 bg-gray-main p-6">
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
                className="flex items-center justify-center gap-2 rounded-md border border-gray-b bg-dark-secondary p-2"
              >
                <feature.icon className="size-4 text-gold-main" />
                <span className="text-xs text-white-b">{feature.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Multipliers */}
        <div className="grid grid-cols-3 gap-3">
          {gameInfo.tips.map((mult, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center rounded-md border border-gray-b bg-dark-secondary p-4 text-center"
            >
              <p className="mb-1 text-sm font-bold text-gold-main">
                {mult.name}
              </p>
              <p className="mb-2 text-xs text-gray-t">{mult.text}</p>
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

export { CoinFlipInfoModal };
