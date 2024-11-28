import React from "react";
import { Info, Sparkles, Timer, Shield } from "lucide-react";
import { Modal } from "@/components/Modal";
import { useModalContext } from "@/contexts/ModalContext";
import { EModalType } from "@/contexts/ModalContext/constants";

const CoinFlipInfoModal = () => {
  const { openedModals, toggleModal } = useModalContext();

  const gameInfo = {
    title: "Coin Flip",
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
          {gameInfo.tips.map((mult, index) => (
            <div
              key={index}
              className="rounded-md border border-gray-light bg-dark-main p-3 text-center transition-colors duration-200 hover:border-gold-main"
            >
              <p className="mb-1 text-sm font-bold text-gold-main">
                {mult.name}
              </p>
              <p className="mb-2 text-xs text-gray-t">{mult.text}</p>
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

export default CoinFlipInfoModal;
