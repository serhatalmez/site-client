import { Calendar, Gift, Shield, Ticket } from "lucide-react";
import React from "react";
import { useShallow } from "zustand/react/shallow";

import { Modal } from "@/components/modal";
import { useModalStore } from "@/features/modal/store";
import { EModalType } from "@/features/modal/types";

const RaffleLeaderboardModal = () => {
  const { openedModals, toggleModal } = useModalStore(
    useShallow((state) => ({
      openedModals: state.openedModals,
      toggleModal: state.toggleModal,
    })),
  );
  const raffleInfo = {
    title: "Raffle Leaderboard",
    description:
      "Join our weekly raffle system where your gameplay earns you tickets for a chance to win big! The more you play, the more tickets you earn, increasing your chances of winning. Our provably fair system ensures completely random and transparent winner selection.",
    features: [
      { icon: Calendar, text: "Weekly Draws" },
      { icon: Shield, text: "Provably Fair" },
      { icon: Gift, text: "Free KYC Ticket" },
    ],
    rules: [
      "Competition period runs for 7 days",
      "Earn tickets based on game mode house edge",
      "Get a free ticket by completing KYC",
      "Winners randomly selected through provably fair system",
      "Multiple tickets increase winning chances",
    ],
    keyInfo: [
      {
        name: "Duration",
        text: "7 Days, check timer for reset",
      },
      {
        name: "Tickets",
        text: "Earned through gameplay",
      },
      {
        name: "Winners",
        text: "Random fair selection",
      },
    ],
  };

  return (
    <Modal
      isOpen={openedModals.RAFFLE_RULES === true}
      onClose={() => toggleModal(EModalType.RAFFLE_RULES, "close")}
      title={
        <div className="flex items-center gap-3">
          <div className="rounded-md bg-gold-main p-2">
            <Ticket className="size-5 text-dark-main" />
          </div>
          <h3 className="text-lg font-bold text-white-b">{raffleInfo.title}</h3>
        </div>
      }
    >
      <div className="space-y-2 bg-gray-main p-6">
        {/* Description & Features */}
        <div className="space-y-4">
          <p className="text-sm leading-relaxed text-gray-t">
            {raffleInfo.description}
          </p>

          {/* Features */}
          <div className="grid grid-cols-3 gap-2 pt-2">
            {raffleInfo.features.map((feature, index) => (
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

        {/* Key Information */}
        <div className="grid grid-cols-3 gap-3">
          {raffleInfo.keyInfo.map((info, index) => (
            <div
              key={index}
              className="flex flex-col items-center justify-center rounded-md border border-gray-b bg-dark-secondary p-4 text-center"
            >
              <p className="mb-1 text-sm font-bold text-gold-main">
                {info.name}
              </p>
              <p className="mb-2 text-xs text-gray-t">{info.text}</p>
            </div>
          ))}
        </div>

        {/* Rules */}
        <div className="rounded-md border border-gray-b bg-dark-secondary p-4">
          <h4 className="mb-3 text-sm font-medium text-gold-main">
            Raffle Rules
          </h4>
          <div className="space-y-2">
            {raffleInfo.rules.map((rule, index) => (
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

export { RaffleLeaderboardModal };
