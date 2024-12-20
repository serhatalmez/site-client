import { Dice1, Info, Shield, Users } from "lucide-react";
import React from "react";

import { Modal } from "@/components/modal";
import { EModalType } from "@/contexts/ModalContext";
import { useModal } from "@/hooks/useModal";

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

const CaseBattlesInfoModal = () => {
  const { isOpen, closeModal } = useModal(EModalType.CASE_BATTLES_INFO);

  return (
    <Modal
      isOpen={isOpen}
      onClose={closeModal}
      title={
        <div className="flex items-center gap-3">
          <div className="rounded-md p-1">
            <Info className="size-5 text-gold-main" />
          </div>
          <h3 className="text-lg font-bold text-white-b">{gameInfo.title}</h3>
        </div>
      }
    >
      <div className="space-y-4 p-4">
        {/* Description & Features */}
        <div className="space-y-4">
          <p className="text-gray-t text-sm leading-relaxed">
            {gameInfo.description}
          </p>

          {/* Features */}
          <div className="grid grid-cols-3 gap-2 pt-2">
            {gameInfo.features.map((feature, index) => (
              <div
                key={index}
                className="flex items-center justify-center gap-2 rounded-md border border-gray-secondary bg-dark-secondary p-2"
              >
                <feature.icon className="size-4 text-gold-main" />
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
              className="flex flex-col items-center justify-center rounded-md border border-gray-secondary bg-dark-secondary p-4 text-center"
            >
              <p className="mb-1 text-sm font-bold text-gold-main">
                {mode.name}
              </p>
              <p className="text-gray-t mb-2 text-xs">{mode.description}</p>
              <p className="text-xs text-gold-main">{mode.formats}</p>
            </div>
          ))}
        </div>

        {/* Rules */}
        <div className="rounded-md border border-gray-secondary bg-dark-secondary p-4">
          <h4 className="mb-3 text-sm font-medium text-gold-main">
            How to Play
          </h4>
          <div className="space-y-2">
            {gameInfo.rules.map((rule, index) => (
              <div key={index} className="group flex items-start gap-2">
                <div className="mt-2 size-1.5 rounded-full bg-gold-main transition-all duration-200" />
                <p className="text-gray-t text-sm transition-colors duration-200">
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
