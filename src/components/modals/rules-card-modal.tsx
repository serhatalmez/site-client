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
import { msg } from "@lingui/core/macro";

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
      className={cn(gameInfo?.className)}
      title={i18n._(gameInfo?.title || msg`Game Rules`)}
    >
      {gameInfo && gameInfo.rules && (
        <div className="flex flex-col gap-5">
          {gameInfo.rules.map((rule, index) => (
            <div key={index} className="text-xs font-medium text-light-3">
              {i18n._(rule)}
            </div>
          ))}
        </div>
      )}
      {gameInfo && gameInfo.features && (
        <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
          {gameInfo.features.map((feature, index) => (
            <div
              key={index}
              className="flex items-center justify-center text-light-2 gap-2 rounded-lg bg-dark-2 px-4 py-3"
            >
              <feature.icon className="size-4" />
              <span className="text-sm font-semibold leading-none">
                {i18n._(feature.text)}
              </span>
            </div>
          ))}
        </div>
      )}
    </Modal>
  );
};

export default RulesCardModal;
