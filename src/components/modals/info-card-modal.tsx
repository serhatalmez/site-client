"use client";
import { Trans } from "@lingui/react/macro";
import React, { useEffect } from "react";
import { twMerge } from "tailwind-merge";

import { Modal } from "@/components/modal";
import { getGameInfoCards } from "@/constants/info-cards";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import Clock from "@/icons/clock.svg";

import CopyableField from "../copyable-field";
import { Label } from "../ui/label";

interface IGameInfo {
  title: React.ReactNode;
  className?: string;
  description?: React.ReactNode;
  features?: { icon: React.ElementType; text: React.ReactNode }[];
  rules?: React.ReactNode[];
  modes?: {
    name: React.ReactNode;
    description: React.ReactNode;
    formats: React.ReactNode;
  }[];
  tips?: { name: React.ReactNode; text: React.ReactNode }[];
  cards?: { name: React.ReactNode; description: React.ReactNode }[];
  keyInfo?: { name: React.ReactNode; text: React.ReactNode }[];
  gameStats?: {
    icon: React.ElementType;
    title: React.ReactNode;
    desc: React.ReactNode;
  }[];
  multipliers?: { name: React.ReactNode; value: React.ReactNode }[];
  pointSystem?: { name: React.ReactNode; text: React.ReactNode }[];
  categories?: {
    name: React.ReactNode;
    description: React.ReactNode;
    guidelines: React.ReactNode;
  }[];
  rainsPerHour?: {
    name: React.ReactNode;
    description: React.ReactNode;
  }[];
}

const InfoCardModal = () => {
  const { isOpen, closeModal, data } = useModal(EModalType.INFO_MODAL);
  const [gameInfo, setGameInfo] = React.useState<IGameInfo | null>(null);

  useEffect(() => {
    if (data) {
      if (data.type) {
        // Call the function to get the object
        const gameInfoCards = getGameInfoCards();
        setGameInfo(gameInfoCards[data.type as keyof typeof gameInfoCards]);
      }
    }
  }, [data]);

  return (
    <Modal
      isOpen={isOpen}
      onClose={closeModal}
      title={gameInfo?.title}
      className={twMerge("md:max-w-[550px]", gameInfo?.className)}
    >
      {gameInfo && (
        <div className="mx-auto w-full">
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
                      className="shadow-gray flex items-center justify-center gap-1.5 rounded bg-dark-1 p-3"
                    >
                      <feature.icon className="size-3.5 text-yellow-2" />
                      <span className="text-xs leading-none text-light-2">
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
                      className="shadow-gray flex flex-col items-start justify-center rounded bg-dark-1 p-6 py-3"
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
                      className="shadow-gray flex flex-col items-center justify-center rounded bg-dark-1 p-3"
                    >
                      <p className="mb-1 text-sm font-bold text-yellow-2">
                        {info.name}
                      </p>
                      <p className="text-gray-t mb-2 text-xs">{info.text}</p>
                    </div>
                  ))}
                </div>
              )}

              {/* Multipliers */}
              {gameInfo.multipliers && (
                <div className="grid grid-cols-4 gap-2">
                  {gameInfo.multipliers.map((mult, index) => (
                    <div
                      key={index}
                      className="shadow-gray flex flex-col items-center justify-center rounded bg-dark-1 p-3"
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
                      className="shadow-gray flex flex-col items-center justify-center rounded bg-dark-1 p-6 text-center"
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
                      className="shadow-gray rounded bg-dark-1 p-3 text-center"
                    >
                      <p className="text-sm text-white">{category.name}</p>
                      <p className="my-2 text-xs text-foreground">
                        {category.description}
                      </p>
                      <p className="text-xs text-foreground">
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
                      className="shadow-gray flex flex-col items-center justify-center rounded bg-dark-1 p-3"
                    >
                      <p className="mb-1 text-sm font-bold text-yellow-2">
                        {info.name}
                      </p>
                      <p className="text-gray-t mb-2 text-xs">{info.text}</p>
                    </div>
                  ))}
                </div>
              )}
              {/* Tips */}
              {gameInfo.rainsPerHour && (
                <div className="flex flex-col gap-3">
                  {gameInfo.rainsPerHour.map((tip, index) => (
                    <div
                      key={index}
                      className="shadow-gray flex items-center justify-between rounded bg-dark-1 p-3"
                    >
                      <span className="text-sm text-white">
                        {tip.name} deposited
                      </span>
                      <div className="flex items-center gap-2">
                        <Clock className="size-3.5 text-yellow-2" />
                        <span className="text-xs font-normal text-yellow-2">
                          {tip.description}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
              {gameInfo.tips && (
                <div className="grid grid-cols-3 gap-3">
                  {gameInfo.tips.map((tip, index) => (
                    <div
                      key={index}
                      className="shadow-gray flex flex-col items-center justify-center rounded bg-dark-1 p-3"
                    >
                      <p className="text-sm text-white">{tip.name}</p>
                      <p className="text-gray-t mb-2 text-xs">{tip.text}</p>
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
                      className="rounded bg-dark-4 p-3 text-center transition-colors duration-200 hover:border-yellow-2"
                    >
                      <stat.icon className="mx-auto mb-2 size-5 text-yellow-2" />
                      <p className="text-sm font-medium text-light-2">
                        {stat.title}
                      </p>
                      <p className="text-gray-t text-xs">{stat.desc}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Rules */}
            {gameInfo.rules && (
              <div className="shadow-gray flex flex-col gap-3 rounded bg-dark-1 p-6">
                <Label className=" text-lg leading-none text-white">
                  <Trans id="info.card.modal.rules">Rules</Trans>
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
            )}
            {data?.data && (data.data.serverSeed || data.data.eosBlockId) && (
              <div className="mt-3 flex flex-col gap-3">
                <Label className=" text-bold text-lg font-semibold text-white ">
                  <Trans id="infoCardModal.provablyFair">Provably Fair</Trans>
                </Label>
                <p className="text-sm leading-relaxed text-foreground">
                  <Trans id="infoCardModal.provablyFairText">
                    The following information is regarding the current game as
                    of opening of this menu, please refresh the page to get the
                    latest information.
                  </Trans>
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <div className="shadow-gray rounded bg-dark-1 p-4">
                    <Label className="text-white">
                      {data.data.game || "Game"} ID
                    </Label>
                    <CopyableField text={data.data.id || ""} label="gameId" />
                  </div>

                  <div className="shadow-gray rounded bg-dark-1 p-4">
                    <Label className="text-white"> EOS Block ID</Label>
                    <CopyableField
                      text={
                        data.data.eosBlockId?.toString() ||
                        "Waiting for game to start"
                      }
                      label="eosBlockId"
                    />
                  </div>
                </div>

                <div className="shadow-gray rounded bg-dark-1 p-4">
                  <div className="space-y-2">
                    <div className="group">
                      <Label className="text-white">Server Seed</Label>
                      <CopyableField
                        text={
                          data.data.serverSeed || "Waiting for game to start"
                        }
                        label="serverSeed"
                      />
                    </div>

                    {data.data.showPbSeed && (
                      <div className="group">
                        <Label className="text-white">Public Seed</Label>
                        <CopyableField
                          text={
                            data.data.publicSeed || "Waiting for game to start"
                          }
                          label="publicSeed"
                        />
                      </div>
                    )}
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </Modal>
  );
};

export default InfoCardModal;
