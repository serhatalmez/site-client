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
      className={cn(
        "bg-dark-2 border !border-dark-1 rounded p-6 pt-5",
        gameInfo?.className,
      )}
    >
      {gameInfo && (
        <div className="flex flex-col gap-6">
          <div className="flex w-full items-center gap-2">
            <Rules className="-ml-0.5 size-5 text-light-3" />
            <span className="w-full text-base font-semibold text-white">
              {i18n._(gameInfo.title)}
            </span>
            <div
              className="cursor-pointer text-light-5 transition-colors hover:text-yellow-2"
              onClick={() => {
                closeModal();
                setGameInfo(null);
              }}
            >
              <CloseIcon className="size-3 text-light-5" />
            </div>
          </div>
          {gameInfo.rules && (
            <div className="flex flex-col gap-5">
              {gameInfo.rules.map((rule, index) => (
                <div key={index} className="text-sm font-bold text-light-3">
                  {i18n._(rule)}
                </div>
              ))}
            </div>
          )}
          {gameInfo.features && (
            <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
              {gameInfo.features.map((feature, index) => (
                <div
                  key={index}
                  className="flex items-center justify-center gap-2 rounded-3xl border border-light-5 px-4 py-2"
                >
                  <feature.icon className="size-3.5 text-yellow-2" />
                  <span className="text-xs font-medium leading-none text-light-1">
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
