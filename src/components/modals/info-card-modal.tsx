"use client";
import { Trans } from "@lingui/react";
import { Trans as TransMacro } from "@lingui/react/macro";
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
  titleId: string;
  titleDefault: string;
  className?: string;
  descriptionId?: string;
  descriptionDefault?: string;
  features?: { icon: React.ElementType; textId: string; textDefault: string }[];
  rules?: { id: string; default: string; key: string }[];
  modes?: {
    nameId: string;
    nameDefault: string;
    descriptionId: string;
    descriptionDefault: string;
    formatsId: string;
    formatsDefault: string;
  }[];
  tips?: {
    nameId: string;
    nameDefault: string;
    textId: string;
    textDefault: string;
  }[];
  cards?: {
    nameId: string;
    nameDefault: string;
    descriptionId: string;
    descriptionDefault: string;
  }[];
  keyInfo?: {
    nameId: string;
    nameDefault: string;
    textId: string;
    textDefault: string;
  }[];
  gameStats?: {
    icon: React.ElementType;
    titleId: string;
    titleDefault: string;
    descId: string;
    descDefault: string;
  }[];
  multipliers?: {
    nameId: string;
    nameDefault: string;
    valueId: string;
    valueDefault: string;
  }[];
  pointSystem?: {
    nameId: string;
    nameDefault: string;
    textId: string;
    textDefault: string;
  }[];
  categories?: {
    nameId: string;
    nameDefault: string;
    descriptionId: string;
    descriptionDefault: string;
    guidelinesId: string;
    guidelinesDefault: string;
  }[];
  rainsPerHour?: {
    nameId: string;
    nameDefault: string;
    descriptionId?: string;
    descriptionDefault?: string;
    description?: string;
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
      title={
        gameInfo ? (
          <Trans id={gameInfo.titleId} message={gameInfo.titleDefault} />
        ) : undefined
      }
      className={twMerge("md:max-w-[550px]", gameInfo?.className)}
    >
      {gameInfo && (
        <div className="mx-auto w-full">
          <div className="space-y-6">
            {/* Description */}
            {gameInfo.descriptionId && gameInfo.descriptionDefault && (
              <p className="text-sm leading-relaxed text-foreground">
                <Trans
                  id={gameInfo.descriptionId}
                  message={gameInfo.descriptionDefault}
                />
              </p>
            )}

            <div className="flex flex-col gap-2">
              {gameInfo.features && (
                <div className="grid grid-cols-1 gap-2 sm:grid-cols-3">
                  {gameInfo.features.map((feature, index) => (
                    <div
                      key={index}
                      className="shadow-gray flex items-center justify-center gap-1.5 rounded-sm bg-dark-1"
                    >
                      <feature.icon className="size-3.5 text-primary" />
                      <span className="text-xs leading-none text-light-2">
                        <Trans
                          id={feature.textId}
                          message={feature.textDefault}
                        />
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
                      className="shadow-gray flex flex-col items-start justify-center rounded-sm bg-dark-1 p-6 py-3"
                    >
                      <p className="mb-1 text-white">
                        <Trans id={mode.nameId} message={mode.nameDefault} />
                      </p>
                      <p className="text-xs text-foreground">
                        <Trans
                          id={mode.descriptionId}
                          message={mode.descriptionDefault}
                        />
                      </p>
                      {/* <p className="text-sm text-foreground">
                        <Trans id={mode.formatsId} message={mode.formatsDefault} />
                      </p> */}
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
                      className="shadow-gray flex flex-col items-center justify-center rounded-sm bg-dark-1"
                    >
                      <p className="mb-1 text-sm font-bold text-primary">
                        <Trans id={info.nameId} message={info.nameDefault} />
                      </p>
                      <p className="text-gray-t mb-2 text-xs">
                        <Trans id={info.textId} message={info.textDefault} />
                      </p>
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
                      className="shadow-gray flex flex-col items-center justify-center rounded-sm bg-dark-1"
                    >
                      <p className="text-sm text-white">
                        <Trans id={mult.nameId} message={mult.nameDefault} />
                      </p>
                      <p className="text-lg text-foreground">
                        <Trans id={mult.valueId} message={mult.valueDefault} />
                      </p>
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
                      className="shadow-gray flex flex-col items-center justify-center rounded-sm bg-dark-1 p-6 text-center"
                    >
                      <p className="mb-1 text-sm text-white">
                        <Trans id={card.nameId} message={card.nameDefault} />
                      </p>
                      <p className="text-xs text-foreground">
                        <Trans
                          id={card.descriptionId}
                          message={card.descriptionDefault}
                        />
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
                      className="shadow-gray rounded-sm bg-dark-1 text-center"
                    >
                      <p className="text-sm text-white">
                        <Trans
                          id={category.nameId}
                          message={category.nameDefault}
                        />
                      </p>
                      <p className="my-2 text-xs text-foreground">
                        <Trans
                          id={category.descriptionId}
                          message={category.descriptionDefault}
                        />
                      </p>
                      <p className="text-xs text-foreground">
                        <Trans
                          id={category.guidelinesId}
                          message={category.guidelinesDefault}
                        />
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
                      className="shadow-gray flex flex-col items-center justify-center rounded-sm bg-dark-1"
                    >
                      <p className="mb-1 text-sm font-bold text-primary">
                        <Trans id={info.nameId} message={info.nameDefault} />
                      </p>
                      <p className="text-gray-t mb-2 text-xs">
                        <Trans id={info.textId} message={info.textDefault} />
                      </p>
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
                      className="flex items-center justify-between rounded-lg bg-dark-2 p-4"
                    >
                      <span className="text-xs font-medium text-white">
                        <Trans id={tip.nameId} message={tip.nameDefault} />{" "}
                        deposited
                      </span>
                      {tip.description ||
                        (tip.descriptionId && tip.descriptionDefault && (
                          <div className="flex items-center gap-1">
                            <Clock className="size-3 text-light-3" />
                            <span className="text-xs font-medium text-primary">
                              {tip.descriptionId && tip.descriptionDefault ? (
                                <Trans
                                  id={tip.descriptionId}
                                  message={tip.descriptionDefault}
                                />
                              ) : (
                                tip.description
                              )}
                            </span>
                          </div>
                        ))}
                    </div>
                  ))}
                </div>
              )}

              {gameInfo.tips && (
                <div className="grid grid-cols-3 gap-3">
                  {gameInfo.tips.map((tip, index) => (
                    <div
                      key={index}
                      className="shadow-gray flex flex-col items-center justify-center rounded-sm bg-dark-1"
                    >
                      <p className="text-sm text-white">
                        <Trans id={tip.nameId} message={tip.nameDefault} />
                      </p>
                      <p className="text-gray-t mb-2 text-xs">
                        <Trans id={tip.textId} message={tip.textDefault} />
                      </p>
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
                      className="rounded-sm bg-dark-4 text-center transition-colors duration-200 hover:border-primary"
                    >
                      <stat.icon className="mx-auto mb-2 size-5 text-primary" />
                      <p className="text-sm font-medium text-light-2">
                        <Trans id={stat.titleId} message={stat.titleDefault} />
                      </p>
                      <p className="text-gray-t text-xs">
                        <Trans id={stat.descId} message={stat.descDefault} />
                      </p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Rules */}
            {gameInfo.rules && (
              <div className="shadow-gray flex flex-col gap-3 rounded-sm bg-dark-1 p-6">
                <Label className=" text-lg leading-none text-white">
                  <TransMacro id="info.card.modal.rules">Rules</TransMacro>
                </Label>

                <div className="flex flex-col pl-3">
                  {gameInfo.rules.map((rule, index) => (
                    <div
                      key={rule.key || index}
                      className="group flex items-center gap-2"
                    >
                      <div className="size-1 rounded-full bg-foreground" />
                      <p className="text-sm text-foreground">
                        <Trans id={rule.id} message={rule.default} />
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            )}

            {data?.data && (data.data.serverSeed || data.data.eosBlockId) && (
              <div className="mt-3 flex flex-col gap-3">
                <Label className=" text-bold text-lg font-semibold text-white ">
                  <TransMacro id="infoCardModal.provablyFair">
                    Provably Fair
                  </TransMacro>
                </Label>
                <p className="text-sm leading-relaxed text-foreground">
                  <TransMacro id="infoCardModal.provablyFairText">
                    The following information is regarding the current game as
                    of opening of this menu, please refresh the page to get the
                    latest information.
                  </TransMacro>
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <div className="shadow-gray rounded-sm bg-dark-1 p-4">
                    <Label className="text-white">
                      {data.data.game || "Game"} ID
                    </Label>
                    <CopyableField text={data.data.id || ""} label="gameId" />
                  </div>

                  <div className="shadow-gray rounded-sm bg-dark-1 p-4">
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

                <div className="shadow-gray rounded-sm bg-dark-1 p-4">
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
