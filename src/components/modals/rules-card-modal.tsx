"use client";
"use client";
import type { MessageDescriptor } from "@lingui/core";
import { i18n } from "@lingui/core"; // Assuming you're using @lingui/core for i18n
import React, { useEffect } from "react";

import { Modal } from "@/components/modal";
import { GameRulesCards } from "@/constants/rules-cards";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import CloseIcon from "@/icons/close.svg";
import Rules from "@/icons/rules.svg";
import { cn } from "@/lib/utils";

interface IGameRules {
  title: MessageDescriptor;
  className?: string;
  features?: { icon: React.ElementType; text: MessageDescriptor }[];
  rules?: Array<MessageDescriptor>;
}

const RulesCardModal = () => {
  const { isOpen, closeModal, data } = useModal(EModalType.RULES_MODAL);
  const [gameInfo, setGameInfo] = React.useState<IGameRules | null>(null);

  useEffect(() => {
    if (data) {
      if (data.type) {
        setGameInfo(GameRulesCards[data.type as keyof typeof GameRulesCards]);
      }
    }
  }, [data]);

  return (
    <Modal
      isOpen={isOpen}
      onClose={closeModal}
      title={i18n._(
        gameInfo?.title || { id: "rules.title", message: "Game Rules" },
      )}
      className={gameInfo?.className}
    >
      {gameInfo && (
        <div className="flex flex-col gap-6">
          {gameInfo.rules && (
            <div className="flex flex-col gap-3">
              {gameInfo.rules.map((rule, index) => (
                <p key={index} className="text-sm text-light-2">
                  {i18n._(rule)}
                </p>
              ))}
            </div>
          )}
          {gameInfo.features && (
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {gameInfo.features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center justify-center gap-2 rounded-full border border-light-5 bg-dark-1 p-3"
                >
                  <feature.icon className="size-3.5 text-yellow-2" />
                  <span className="text-sm font-medium leading-none text-light-1">
                    {i18n._(feature.text)}
                  </span>
                </div>
              ))}
            </div>
          )}
        </div>
      )}
    </Modal>
  );
};

export default RulesCardModal;
