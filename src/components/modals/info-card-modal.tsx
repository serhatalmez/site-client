"use client";
import { Info } from "lucide-react";
import React, { useEffect } from "react";

import { Modal } from "@/components/modal";
import { GameInfoCards } from "@/constants/info-cards";
import { EModalType } from "@/contexts/ModalContext";
import { useModal } from "@/hooks/useModal";

interface IGameInfo {
  title: string;
  description: string;
  features: { icon: React.ElementType; text: string }[];
  rules: string[];
  modes?: { name: string; description: string; formats: string }[];
  tips?: { name: string; text: string }[];
  cards?: { name: string; description: string }[];
  keyInfo?: { name: string; text: string }[];
  gameStats?: { icon: React.ElementType; title: string; desc: string }[];
  multipliers?: { name: string; value: string }[];
  pointSystem?: { name: string; text: string }[];
}

const InfoCardModal = () => {
  const { isOpen, closeModal, data } = useModal(EModalType.INFO_MODAL);
  const [gameInfo, setGameInfo] = React.useState<IGameInfo | null>(null);
  useEffect(() => {
    if (data) {
      if (data.type) {
        setGameInfo(GameInfoCards[data.type as keyof typeof GameInfoCards]);
      }
    }
  }, [data]);

  return (
    <Modal
      isOpen={isOpen}
      onClose={closeModal}
      title={
        <div className="flex items-center gap-3">
          <div className="rounded-md p-1">
            <Info className="size-5 text-gold-main" />
          </div>
          <h3 className="text-lg text-white-b">{gameInfo?.title}</h3>
        </div>
      }
      className="md:max-w-[550px]"
    >
      {gameInfo && (
        <div className="mx-auto w-full space-y-4 p-3">
          <div className="space-y-4">
            {/* Description */}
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

            {/* Game Modes */}
            {gameInfo.modes && (
              <div className="grid grid-cols-3 gap-3">
                {gameInfo.modes.map((mode, index) => (
                  <div
                    key={index}
                    className="flex flex-col items-center justify-center rounded-md border border-gray-secondary bg-dark-secondary p-4 text-center"
                  >
                    <p className="mb-1 text-sm font-bold text-gold-main">
                      {mode.name}
                    </p>
                    <p className="text-gray-t mb-2 text-xs">
                      {mode.description}
                    </p>
                    <p className="text-xs text-gold-main">{mode.formats}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Key Information */}
            {gameInfo.keyInfo && (
              <div className="grid grid-cols-3 gap-3">
                {gameInfo.keyInfo.map((info, index) => (
                  <div
                    key={index}
                    className="flex flex-col items-center justify-center rounded-md border border-gray-secondary bg-dark-secondary p-4 text-center"
                  >
                    <p className="mb-1 text-sm font-bold text-gold-main">
                      {info.name}
                    </p>
                    <p className="text-gray-t mb-2 text-xs">{info.text}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Multipliers */}
            {gameInfo.multipliers && (
              <div className="grid grid-cols-3 gap-2">
                {gameInfo.multipliers.map((mult, index) => (
                  <div
                    key={index}
                    className="rounded-md border border-gray-secondary bg-dark-secondary p-2 text-center"
                  >
                    <p className="text-gray-t mb-1 text-sm">{mult.name}</p>
                    <p className="text-l text-gold-main">{mult.value}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Difficulty Levels */}
            {gameInfo.cards && (
              <div className="grid grid-cols-2 gap-3 lg:grid-cols-3">
                {gameInfo.cards.map((card, index) => (
                  <div
                    key={index}
                    className="flex flex-col items-center justify-center rounded-md border border-gray-secondary bg-dark-secondary p-4 text-center"
                  >
                    <p className="mb-1 text-sm font-bold text-gold-main">
                      {card.name}
                    </p>
                    <p className="text-gray-t mb-2 text-xs">
                      {card.description}
                    </p>
                  </div>
                ))}
              </div>
            )}

            {/* Point System */}
            {gameInfo.pointSystem && (
              <div className="grid grid-cols-3 gap-3">
                {gameInfo.pointSystem.map((info, index) => (
                  <div
                    key={index}
                    className="flex flex-col items-center justify-center rounded-md border border-gray-secondary bg-dark-secondary p-4 text-center"
                  >
                    <p className="mb-1 text-sm font-bold text-gold-main">
                      {info.name}
                    </p>
                    <p className="text-gray-t mb-2 text-xs">{info.text}</p>
                  </div>
                ))}
              </div>
            )}
            {/* Tips */}
            {gameInfo.tips && (
              <div className="grid grid-cols-3 gap-3">
                {gameInfo.tips.map((mult, index) => (
                  <div
                    key={index}
                    className="flex flex-col items-center justify-center rounded-md border border-gray-secondary bg-dark-secondary p-4 text-center"
                  >
                    <p className="mb-1 text-sm font-bold text-gold-main">
                      {mult.name}
                    </p>
                    <p className="text-gray-t mb-2 text-xs">{mult.text}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Game Stats / Controls */}
            {gameInfo.gameStats && (
              <div className="grid grid-cols-3 gap-3">
                {gameInfo.gameStats.map((stat, index) => (
                  <div
                    key={index}
                    className="rounded-md border border-gray-light bg-dark-main p-3 text-center transition-colors duration-200 hover:border-gold-main"
                  >
                    <stat.icon className="mx-auto mb-2 size-5 text-gold-main" />
                    <p className="text-sm font-medium text-white-b">
                      {stat.title}
                    </p>
                    <p className="text-gray-t text-xs">{stat.desc}</p>
                  </div>
                ))}
              </div>
            )}

            {/* Rules */}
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
      )}
    </Modal>
  );
};

export default InfoCardModal;
