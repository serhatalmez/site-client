"use client";
import { Info } from "lucide-react";
import React, { useEffect } from "react";
import { twMerge } from "tailwind-merge";

import { Modal } from "@/components/modal";
import { GameInfoCards } from "@/constants/info-cards";
import { EModalType } from "@/contexts/ModalContext";
import { useModal } from "@/hooks/useModal";

import { Label } from "../ui/label";

interface IGameInfo {
  title: string;
  className?: string;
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
  categories?: {
    name: string;
    description: string;
    guidelines: string;
  }[];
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
      title={gameInfo?.title}
      titleIcon={<Info className="size-5 text-gold-main" />}
      className={twMerge("md:max-w-[550px]", gameInfo?.className)}
    >
      {gameInfo && (
        <div className="mx-auto mt-4 w-full">
          <div className="space-y-6">
            {/* Description */}

            <p className="text-sm leading-relaxed text-foreground">
              {gameInfo.description}
            </p>

            <div className="flex flex-col gap-2">
              {gameInfo.features && (
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {gameInfo.features.map((feature, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-center gap-1.5 rounded bg-gray-secondary p-3 shadow-gray"
                    >
                      <feature.icon className="size-3.5 text-gold-main" />
                      <span className="text-xs leading-none text-white-b">
                        {feature.text}
                      </span>
                    </div>
                  ))}
                </div>
              )}

              {/* Game Modes */}
              {gameInfo.modes && (
                <div className="grid grid-cols-1 gap-2 lg:grid-cols-3">
                  {gameInfo.modes.map((mode, index) => (
                    <div
                      key={index}
                      className="flex flex-col items-start justify-center rounded bg-gray-secondary p-6 py-3 shadow-gray"
                    >
                      <p className="mb-1 text-white">{mode.name}</p>
                      <p className="text-xs text-foreground">
                        {mode.description}
                      </p>
                      {/* <p className="text-sm text-foreground">{mode.formats}</p> */}
                    </div>
                  ))}
                </div>
              )}

              {/* Key Information */}
              {gameInfo.keyInfo && (
                <div className="grid grid-cols-3 gap-2">
                  {gameInfo.keyInfo.map((info, index) => (
                    <div
                      key={index}
                      className="flex flex-col items-center justify-center rounded bg-gray-secondary p-3 shadow-gray"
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
                      className="flex flex-col items-center justify-center rounded bg-gray-secondary p-3 shadow-gray"
                    >
                      <p className="text-sm text-white">{mult.name}</p>
                      <p className="text-lg text-foreground">{mult.value}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Difficulty Levels */}
              {gameInfo.cards && (
                <div className="grid grid-cols-2 gap-2">
                  {gameInfo.cards.map((card, index) => (
                    <div
                      key={index}
                      className="flex flex-col items-center justify-center rounded bg-gray-secondary p-6 text-center shadow-gray"
                    >
                      <p className="mb-1 text-sm text-white">{card.name}</p>
                      <p className="text-xs text-foreground">
                        {card.description}
                      </p>
                    </div>
                  ))}
                </div>
              )}

              {/* Categories */}

              {gameInfo.categories && (
                <div className="grid grid-cols-3 gap-3">
                  {gameInfo.categories.map((category, index) => (
                    <div
                      key={index}
                      className="rounded-md border border-gray-secondary bg-dark-secondary p-3 text-center"
                    >
                      <p className="mb-1 text-sm font-bold text-gold-main">
                        {category.name}
                      </p>
                      <p className="text-gray-t mb-2 text-xs">
                        {category.description}
                      </p>
                      <p className="text-xs text-white-b">
                        {category.guidelines}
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
            </div>

            {/* Rules */}
            <div className="flex flex-col gap-3 rounded border-gray-secondary bg-gray-secondary p-6 shadow-gray">
              <Label className=" text-lg leading-none text-white">
                Game Rules
              </Label>

              <div className="flex flex-col pl-3">
                {gameInfo.rules.map((rule, index) => (
                  <div key={index} className="group flex items-center gap-2">
                    <div className="size-1 rounded-full bg-foreground" />
                    <p className="text-sm text-foreground">{rule}</p>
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
