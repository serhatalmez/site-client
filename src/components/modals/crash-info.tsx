import { Info, Rocket, Shield, Target, TrendingUp, Zap } from "lucide-react";
import React from "react";
import { useShallow } from "zustand/react/shallow";

import { Modal } from "@/components/modal";
import { useModalStore } from "@/features/modal/store";
import { EModalType } from "@/features/modal/types";

const CrashInfoModal = () => {
  const { openedModals, toggleModal } = useModalStore(
    useShallow((state) => ({
      openedModals: state.openedModals,
      toggleModal: state.toggleModal,
    })),
  );
  const gameInfo = {
    title: "Crash Game",
    description:
      "Join the excitement of our multiplier-based Crash game where you bet on the rocket's trajectory. Cash out before it crashes to multiply your winnings!",
    features: [
      { icon: Zap, text: "Dynamic Rounds" },
      { icon: Shield, text: "Provably Fair" },
      { icon: Rocket, text: "Auto Cashout" },
    ],
    rules: [
      "Minimum bet: 0.10 coins. Maximum bet: 100 coins",
      "Multiplier starts at 1.00x and increases",
      "Cash out any time before crash to secure wins",
    ],
    gameStats: [
      { icon: Target, title: "Auto Cashout", desc: "Set your target" },
      { icon: TrendingUp, title: "Manual Mode", desc: "Control your exit" },
      { icon: Rocket, title: "Multipliers", desc: "No limit" },
    ],
  };

  return (
    <Modal
      isOpen={openedModals.CRASH_INFO === true}
      onClose={() => toggleModal(EModalType.CRASH_INFO, "close")}
      title={
        <div className="flex items-center gap-3">
          <div className="rounded-md bg-gold-main p-2">
            <Info className="size-5 text-dark-main" />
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
                <feature.icon className="size-4 text-gold-main" />
                <span className="text-xs text-white-b">{feature.text}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Game Stats / Controls */}
        <div className="grid grid-cols-3 gap-3">
          {gameInfo.gameStats.map((stat, index) => (
            <div
              key={index}
              className="rounded-md border border-gray-light bg-dark-main p-3 text-center transition-colors duration-200 hover:border-gold-main"
            >
              <stat.icon className="mx-auto mb-2 size-5 text-gold-main" />
              <p className="text-sm font-medium text-white-b">{stat.title}</p>
              <p className="text-xs text-gray-t">{stat.desc}</p>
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

export default CrashInfoModal;
