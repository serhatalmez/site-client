"use client";
import { Check, Copy } from "lucide-react";
import React, { useEffect } from "react";
import { twMerge } from "tailwind-merge";

import { Modal } from "@/components/modal";
import { Icons } from "@/constants/icons";
import { GameInfoCards } from "@/constants/info-cards";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";

import { Label } from "../ui/label";

interface IGameInfo {
  title: string;
  className?: string;
  description?: string;
  features?: { icon: React.ElementType; text: string }[];
  rules?: string[];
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
  rainsPerHour?: {
    name: string;
    description: string;
  }[];
}

const InfoCardModal = () => {
  const { isOpen, closeModal, data } = useModal(EModalType.INFO_MODAL);
  const [gameInfo, setGameInfo] = React.useState<IGameInfo | null>(null);
  const [copiedField, setCopiedField] = React.useState<string | null>(null);
  useEffect(() => {
    if (data) {
      if (data.type) {
        setGameInfo(GameInfoCards[data.type as keyof typeof GameInfoCards]);
      }
    }
  }, [data]);
  const handleCopy = async (text: string, field: string) => {
    if (!text) return;
    await navigator.clipboard.writeText(text);
    setCopiedField(field);
    setTimeout(() => setCopiedField(null), 2000);
  };

  const CopyableField = ({ text, label }: { text: string; label: string }) => (
    <div className="group flex items-center justify-between gap-2">
      <p className="break-all text-sm text-foreground">
        {text || "Not available"}
      </p>
      <button
        onClick={() => handleCopy(text, label)}
        className="text-gray-t flex items-center justify-center rounded p-1 hover:text-white-b"
        disabled={!text}
      >
        {copiedField === label ? (
          <Check className="size-4" />
        ) : (
          <Copy className="size-4" />
        )}
      </button>
    </div>
  );
  return (
    <Modal
      isOpen={isOpen}
      onClose={closeModal}
      title={gameInfo?.title}
      titleIcon={<Icons.Info />}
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
                      className="rounded bg-gray-secondary p-3 text-center shadow-gray"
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
              {/* Tips */}
              {gameInfo.rainsPerHour && (
                <div className="flex flex-col gap-3">
                  {gameInfo.rainsPerHour.map((tip, index) => (
                    <div
                      key={index}
                      className="flex items-center justify-between rounded bg-gray-secondary p-3 shadow-gray"
                    >
                      <span className="text-sm text-white">
                        {tip.name} deposited
                      </span>
                      <div className="flex items-center gap-2">
                        <Icons.Clock className="size-3.5 text-gold-main" />
                        <span className="text-xs font-normal text-gold-main">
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
                      className="flex flex-col items-center justify-center rounded bg-gray-secondary p-3 shadow-gray"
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
                      className="rounded bg-dark-main p-3 text-center transition-colors duration-200 hover:border-gold-main"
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
            {gameInfo.rules && (
              <div className="flex flex-col gap-3 rounded bg-gray-secondary p-6 shadow-gray">
                <Label className=" text-lg leading-none text-white">
                  Rules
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
                  Provably Fair
                </Label>
                <p className="text-sm leading-relaxed text-foreground">
                  The following information is regarding the current game as of
                  opening of this menu, please refresh the page to get the
                  latest information.
                </p>
                <div className="grid grid-cols-2 gap-3">
                  <div className="rounded bg-gray-secondary p-4 shadow-gray">
                    <Label className="text-white">
                      {data.data.game || "Game"} ID
                    </Label>
                    <CopyableField text={data.data.id || ""} label="gameId" />
                  </div>

                  <div className="rounded bg-gray-secondary p-4 shadow-gray">
                    <Label className="text-white">EOS Block ID</Label>
                    <CopyableField
                      text={
                        data.data.eosBlockId?.toString() ||
                        "Waiting for game to start"
                      }
                      label="eosBlockId"
                    />
                  </div>
                </div>

                <div className="rounded bg-gray-secondary p-4 shadow-gray">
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
