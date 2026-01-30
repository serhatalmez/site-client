import { Trans } from "@lingui/react/macro";
import { ChevronLeft, ChevronRight, Key } from "lucide-react";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import InfoFilled from "@/icons/info_filled.svg";
import Rank from "@/icons/rank.svg";
import TierLocked from "@/icons/tier_locked.svg";
import TierUnlocked from "@/icons/tier_unlocked.svg";
import { cn } from "@/lib/utils";
interface RankCase {
  id: string;
  name: string;
  color: string;
  gradientColor: string; // Add gradient color property
  iconUrl: string;
  caseImageUrl: string;
  requirement: string;
  unlockXP: number;
  rakebackPercentage: number;
}

interface RankCasesProps {
  handleInspectCase: (caseId: string) => void;
  handleOpenCase: (caseId: string) => void;
  userXP: number;
  rankKeysData?: Record<string, number>;
}

const RankCases: React.FC<RankCasesProps> = ({
  handleInspectCase,
  handleOpenCase,
  userXP,
  rankKeysData = {},
}) => {
  const [showRest, setShowRest] = useState(false);

  const ranks: RankCase[] = [
    {
      id: "gladiator",
      name: "Gladiator",
      color: "bg-[#3B352C]",
      gradientColor: "#3B352C",
      iconUrl: "/assets/gladiator.webp",
      caseImageUrl: "/assets/rank_cases/gladiator.webp",
      requirement: "New User",
      unlockXP: 0,
      rakebackPercentage: 15,
    },
    {
      id: "archer",
      name: "Archer",
      color: "bg-[#4D3C2B]",
      gradientColor: "#4D3C2B",
      iconUrl: "/assets/archer.webp",
      caseImageUrl: "/assets/rank_cases/archer.webp",
      requirement: "58000",
      unlockXP: 58000,
      rakebackPercentage: 15,
    },
    {
      id: "centurion",
      name: "Centurion",
      color: "bg-[#313B2C]",
      gradientColor: "#313B2C",
      iconUrl: "/assets/centurion.webp",
      caseImageUrl: "/assets/rank_cases/centurion.webp",
      requirement: "878000",
      unlockXP: 878000,
      rakebackPercentage: 15,
    },
    {
      id: "senator",
      name: "Senator",
      color: "bg-[#323759]",
      gradientColor: "#323759",
      iconUrl: "/assets/senator.webp",
      caseImageUrl: "/assets/rank_cases/senator.webp",
      requirement: "9500000",
      unlockXP: 9500000,
      rakebackPercentage: 15,
    },
    {
      id: "amethyst",
      name: "Amethyst",
      color: "bg-[#483030]",
      gradientColor: "#483030",
      iconUrl: "/assets/amethyst.webp",
      caseImageUrl: "/assets/rank_cases/amethyst.webp",
      requirement: "40000000",
      unlockXP: 40000000,
      rakebackPercentage: 15,
    },
    {
      id: "emperor",
      name: "Emperor",
      color: "bg-[#4D4D4D]",
      gradientColor: "#4D4D4D",
      iconUrl: "/assets/emperor.webp",
      caseImageUrl: "/assets/rank_cases/emperor.webp",
      requirement: "300000000",
      unlockXP: 300000000,
      rakebackPercentage: 15,
    },
  ];

  return (
    <div className="mb-8 flex w-full flex-col">
      <div className="mb-4 flex items-center justify-between">
        <span className="text-sm text-light-3 font-medium">Rakeback</span>
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="sm-icon"
            disabled={!showRest}
            onClick={() => setShowRest(false)}
          >
            <ChevronLeft className="size-5" />
          </Button>
          <Button
            variant="ghost"
            size="sm-icon"
            disabled={showRest}
            onClick={() => setShowRest(true)}
          >
            <ChevronRight className="size-5" />
          </Button>
        </div>
      </div>

      <div className="relative overflow-hidden">
        <div
          className={cn("flex gap-3 transition-all duration-300 ease-in-out", {
            "translate-x-0": !showRest,
            "-translate-x-[30%]": showRest,
          })}
        >
          {ranks.map((rank, index) => (
            <div key={rank.id} className="flex flex-col items-center gap-4">
              <div className="relative flex w-full flex-row items-center gap-3">
                <div className="relative size-6">
                  <Image
                    src={rank.iconUrl}
                    alt={rank.name}
                    width={23}
                    height={28}
                    className="absolute h-7 w-[24px] object-contain"
                  />
                </div>

                {rank.id !== "emperor" && (
                  <div
                    className={`h-[5px] w-[200px] grow rounded-full ${
                      ranks[index].unlockXP > userXP
                        ? "bg-[#272C3A]"
                        : "bg-primary"
                    }`}
                  ></div>
                )}
              </div>

              <div
                className="group relative flex min-w-[239px] flex-col overflow-hidden rounded-lg p-6 shadow-lg"
                style={{
                  background: `linear-gradient(180deg, #242B32 0%, ${rank.gradientColor} 55%)`,
                }}
              >
                <div className="relative mb-6">
                  <div className="relative flex h-36 w-full items-center justify-center overflow-hidden rounded-md">
                    <Image
                      src={
                        rank.caseImageUrl ||
                        "/assets/rank_cases/case-placeholder.webp"
                      }
                      alt={`${rank.name} Case`}
                      width={196}
                      height={140}
                      className="object-contain transition-transform duration-300"
                    />
                  </div>
                </div>

                <div className="flex flex-col">
                  <h3 className="text-center mb-4 text-lg font-bold text-white">
                    {rank.name}
                  </h3>

                  <div
                    className={cn(
                      "mb-3 flex items-center rounded-lg bg-dark-3 px-4 py-3 text-sm font-medium text-light-4",
                      { "justify-between": userXP >= rank.unlockXP },
                    )}
                  >
                    {userXP >= rank.unlockXP ? (
                      <>
                        <span>
                          <Trans id="rank_cases.have.keys">Keys</Trans>
                        </span>
                        <span className="flex items-center gap-2 text-yellow-1">
                          <Key className="size-4 " />
                          {rankKeysData[rank.id.toLowerCase()] === -1
                            ? 0
                            : rankKeysData[rank.id.toLowerCase()] || 0}
                        </span>
                      </>
                    ) : (
                      <>
                        <TierLocked className="mr-2 size-3 text-light-3" />
                        <span>
                          {(() => {
                            const req = rank.requirement;
                            const num = parseInt(req, 10);
                            if (!isNaN(num)) {
                              if (num >= 1_000_000) {
                                return `${num / 1_000_000}M `;
                              } else if (num >= 1_000) {
                                return `${num / 1_000}k `;
                              }
                              return `${num} `;
                            }
                            return `${req} `;
                          })()}
                          <Trans id="rank_cases.to_unlock">to Unlock</Trans>
                        </span>
                      </>
                    )}
                  </div>

                  <div className="flex gap-2">
                    <Button
                      disabled={
                        userXP < rank.unlockXP ||
                        (rankKeysData[rank.id.toLowerCase()] || 0) <= 0
                      }
                      onClick={() => handleOpenCase(rank.id)}
                      className="flex-1"
                    >
                      <Trans id="rank_cases.claim">Claim</Trans>
                    </Button>
                    <Button
                      variant="ghost"
                      onClick={() => handleInspectCase(rank.id)}
                    >
                      <Trans id="rank_cases.inspect">Inspect</Trans>
                    </Button>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default RankCases;
