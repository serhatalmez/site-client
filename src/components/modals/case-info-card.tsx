"use client";
import { Info, Shield, Sparkles, Timer } from "lucide-react";
import React from "react";

import { Modal } from "@/components/modal";
import { EModalType } from "@/contexts/ModalContext";
import { useModal } from "@/hooks/useModal";

const CaseInfoModal = () => {
  const { isOpen, closeModal } = useModal(EModalType.CASE_INFO);

  const gameInfo = {
    title: "Case Opening",
    description:
      "Open a case and win a skin. The skin you win is determined by the case you open. Confirm the drop rates by clicking on a case.",
    features: [
      { icon: Shield, text: "Provably Fair" },
      { icon: Timer, text: "Instant Results" },
      { icon: Sparkles, text: "High Quality Skins" },
    ],
    rules: [
      "You can open multiple cases at once.",
      "Demo mode is available to test the game using real odds.",
    ],
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={closeModal}
      title={
        <div className="flex items-center gap-3">
          <div className="rounded-md p-1">
            <Info className="size-5 text-gold-main" />
          </div>
          <h3 className="text-lg text-white-b">{gameInfo.title}</h3>
        </div>
      }
      className="md:max-w-[550px]"
    >
      <div className="mx-auto w-full space-y-4 p-3">
        {/* Description & Features */}
        <div className="space-y-4">
          <p className="text-gray-t text-sm leading-relaxed">
            {gameInfo.description}
          </p>

          {/* Features */}
          <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
            {gameInfo.features.map((feature, index) => (
              <div
                key={index}
                className="flex items-center justify-center gap-2 rounded-md border border-gray-secondary bg-dark-secondary px-3 py-1.5"
              >
                <feature.icon className="size-4 text-gold-main" />
                <span className="text-xs text-white-b">{feature.text}</span>
              </div>
            ))}
          </div>
          <div className="rounded-md border border-gray-secondary bg-dark-secondary p-2">
            <h4 className="mb-3 text-sm  text-gold-main">Game Rules</h4>
            <div className="space-y-2">
              {gameInfo.rules.map((rule, index) => (
                <div
                  key={index}
                  className="group flex cursor-pointer items-start gap-2"
                >
                  <div className="mt-2 size-1.5 rounded-full bg-gold-main transition-all duration-200 group-hover:bg-gold-main/80" />
                  <p className="text-gray-t text-sm transition-colors duration-200 group-hover:text-white-b">
                    {rule}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </Modal>
  );
};

export default CaseInfoModal;
