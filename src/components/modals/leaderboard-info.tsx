import { Calculator, Calendar, Crown, Trophy } from "lucide-react";
import React from "react";
import { useShallow } from "zustand/react/shallow";

import { Modal } from "@/components/modal";
import { useModalStore } from "@/features/modal/store";
import { EModalType } from "@/features/modal/types";

const LeaderboardRulesModal = () => {
  const { openedModals, toggleModal } = useModalStore(
    useShallow((state) => ({
      openedModals: state.openedModals,
      toggleModal: state.toggleModal,
    })),
  );
  const leaderboardInfo = {
    title: "Weekly Leaderboard",
    description:
      "Compete against other players in our weekly leaderboard challenge. Earn points based on your gameplay across different game modes, where higher risk games reward more points. Rise to the top and claim your position as the weekly champion!",
    features: [
      { icon: Calendar, text: "Weekly Resets" },
      { icon: Calculator, text: "Wager Points" },
      { icon: Crown, text: "Weekly Rewards" },
    ],
    rules: [
      "Competition runs for exactly 7 days",
      "Points awarded scale with game mode house edge",
      "Higher risk games = more points potential",
      "Winner determined by total points accumulated",
    ],
    pointSystem: [
      {
        name: "Duration",
        text: "7 Days, check timer for reset",
      },
      {
        name: "Scoring",
        text: "The more you bet, the more points you earn",
      },
      {
        name: "Victory",
        text: "Highest point total wins",
      },
    ],
  };

  return (
    <Modal
      isOpen={openedModals.LEADERBOARD_RULES === true}
      onClose={() => toggleModal(EModalType.LEADERBOARD_RULES, "close")}
      title={
        <div className="flex items-center gap-3">
          <div className="rounded-md bg-gold-main p-2">
            <Trophy className="size-5 text-dark-main" />
          </div>
          <h3 className="text-lg font-bold text-white-b">
            {leaderboardInfo.title}
          </h3>
        </div>
      }
    >
      <div className="space-y-2 bg-gray-main p-6">
        {/* Description & Features */}
        <div className="space-y-4">
          <p className="text-sm leading-relaxed text-gray-t">
            {leaderboardInfo.description}
          </p>

          {/* Features */}
          <div className="grid grid-cols-3 gap-2 pt-2">
            {leaderboardInfo.features.map((feature, index) => (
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

        {/* Point System */}
        <div className="grid grid-cols-3 gap-3">
          {leaderboardInfo.pointSystem.map((info, index) => (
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
            Competition Rules
          </h4>
          <div className="space-y-2">
            {leaderboardInfo.rules.map((rule, index) => (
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

export { LeaderboardRulesModal };
