import React from "react";
import { Info, Users, Shield, Dice1 } from "lucide-react";
import { Modal } from "@/components/Modal";
import { useModalContext } from "@/contexts/ModalContext";
import { EModalType } from "@/contexts/ModalContext/constants";

const CaseBattlesInfoModal = () => {
  const { openedModals, toggleModal } = useModalContext();

  const gameInfo = {
    title: "Case Battles",
    description:
      "Compete in thrilling case openings against other players. Choose from multiple battle modes and test your luck in 1v1, 1v1v1, or team battles. Each mode offers a unique twist on the classic case opening experience.",
    features: [
      { icon: Users, text: "Multiple Battle Types" },
      { icon: Shield, text: "Provably Fair" },
      { icon: Dice1, text: "Battle your friends" },
    ],
    modes: [
      {
        name: "Normal",
        description: "Classic head-to-head battles where highest value wins",
        formats: "1v1, 1v1v1, 1v1v1v1, 2v2",
      },
      {
        name: "Cursed",
        description: "Reverse battles where lowest value wins",
        formats: "1v1, 1v1v1, 1v1v1v1, 2v2",
      },
      {
        name: "Group",
        description: "All drops combined and split between players",
        formats: "Free-for-all",
      },
    ],
    rules: [
      "Select your preferred battle mode and team size",
      "Choose your cases to open in the battle",
      "All participants must confirm to start the battle",
      "Winners are determined based on the battle mode rules",
    ],
  };

  return (
    <Modal
      isOpen={openedModals.CASE_BATTLES_INFO === true}
      onClose={() => toggleModal(EModalType.CASE_BATTLES_INFO, "close")}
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

        {/* Battle Modes */}
        <div className="grid grid-cols-3 gap-3">
          {gameInfo.modes.map((mode, index) => (
            <div
              key={index}
              className="rounded-md border border-gray-light bg-dark-main p-3 text-center transition-colors duration-200 hover:border-gold-main"
            >
              <p className="mb-1 text-sm font-bold text-gold-main">
                {mode.name}
              </p>
              <p className="mb-2 text-xs text-gray-t">{mode.description}</p>
              <p className="text-xs text-white-b">{mode.formats}</p>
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

export { CaseBattlesInfoModal };
