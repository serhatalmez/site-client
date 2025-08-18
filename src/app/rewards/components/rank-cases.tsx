import { Trans } from "@lingui/react/macro";
import { ChevronLeft, ChevronRight, Key } from "lucide-react";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";
import InfoFilled from "@/icons/info_filled.svg";
import Rank from "@/icons/rank.svg";
import TierLocked from "@/icons/tier_locked.svg";
import TierUnlocked from "@/icons/tier_unlocked.svg";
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
  const [visibleStartIndex, setVisibleStartIndex] = useState<number>(0);
  const [visibleCasesCount, setVisibleCasesCount] = useState<number>(4);
  const containerRef = useRef<HTMLDivElement>(null);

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

  useEffect(() => {
    const updateVisibleCasesCount = () => {
      if (!containerRef.current) return;

      const containerWidth = containerRef.current.clientWidth;
      const estimatedCaseWidth = 239;

      const fullCasesCount = Math.floor(containerWidth / estimatedCaseWidth);

      const totalCases = fullCasesCount;

      setVisibleCasesCount(Math.max(1, Math.min(totalCases, ranks.length)));
    };

    updateVisibleCasesCount();

    const handleResize = () => {
      updateVisibleCasesCount();
    };

    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, [ranks.length]);

  const navigatePrev = () => {
    if (visibleStartIndex > 0) {
      setVisibleStartIndex((prevIndex) => Math.max(0, prevIndex - 1));
    }
  };

  const navigateNext = () => {
    if (visibleStartIndex + visibleCasesCount < ranks.length) {
      setVisibleStartIndex((prevIndex) =>
        Math.min(ranks.length - visibleCasesCount, prevIndex + 1),
      );
    }
  };

  const showExtraCase = visibleStartIndex + visibleCasesCount < ranks.length;
  const visibleRanks = ranks.slice(
    visibleStartIndex,
    visibleStartIndex + visibleCasesCount + (showExtraCase ? 1 : 0),
  );

  return (
    <div className="mb-8 flex w-full flex-col">
      <div className="mb-4 flex items-center justify-between">
        <div className="flex items-center gap-2 text-lg font-bold text-light-2">
          <span className="text-light-2">
            <Rank />
          </span>
          <Trans id="rank_cases.title">Rank Cases</Trans>
        </div>
        <div className="flex gap-2">
          <Button
            variant="secondary"
            size="sm-icon"
            onClick={navigatePrev}
            disabled={visibleStartIndex === 0}
          >
            <ChevronLeft className="size-5" />
          </Button>
          <Button
            variant="secondary"
            size="sm-icon"
            onClick={navigateNext}
            disabled={visibleStartIndex + visibleCasesCount >= ranks.length}
          >
            <ChevronRight className="size-5" />
          </Button>
        </div>
      </div>

      <div ref={containerRef} className="relative overflow-hidden">
        <div
          className="flex gap-3 transition-all duration-300 ease-in-out"
          style={{
            transform: `translateX(0px)`,
          }}
        >
          {visibleRanks.map((rank, index) => (
            <div key={rank.id} className="flex flex-col items-center gap-4">
              <div className="relative flex w-full flex-row items-center gap-3">
                <div className="relative size-6">
                  <Image
                    src={rank.iconUrl}
                    alt={rank.name}
                    width={23}
                    height={28}
                    className="absolute h-7 w-[23px] object-contain"
                  />
                </div>

                {rank.id !== "emperor" && (
                  <div
                    className={`h-[5px] w-[200px] grow rounded-full ${
                      ranks[index + visibleStartIndex].unlockXP > userXP
                        ? "bg-[#272C3A]"
                        : "bg-yellow-2"
                    }`}
                  ></div>
                )}
              </div>

              <div
                className="group relative flex min-w-[239px] flex-col overflow-hidden rounded-lg p-6 shadow-lg"
                style={{
                  background: `radial-gradient(106.15% 63.75% at 46.93% 0%, ${rank.gradientColor} 0%, #181A21 100%)`,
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

                <div className="flex flex-col gap-3 ">
                  <h3 className="text-left text-base font-bold text-white">
                    {rank.name}
                  </h3>
                  <div className="flex items-center justify-start text-sm text-light-2">
                    {userXP >= rank.unlockXP ? (
                      <>
                        <TierUnlocked className="mr-1 size-3 text-gold-light" />
                        <span>
                          <Trans id="rank_cases.unlocked">Unlocked</Trans>
                        </span>
                      </>
                    ) : (
                      <>
                        <TierLocked className="mr-1 size-3 text-light-3" />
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
                  <div className="mt-2 flex items-center justify-start text-sm text-light-3">
                    <InfoFilled
                      className={`mr-1 size-4 ${userXP >= rank.unlockXP ? "text-green-500" : "text-light-3"}`}
                    />
                    <Trans id="rank_cases.exclusive">
                      Exclusive {rank.name} Case
                    </Trans>
                  </div>
                  <div className="flex items-center justify-start text-sm text-light-3">
                    <InfoFilled
                      className={`mr-1 size-4 ${userXP >= rank.unlockXP ? "text-green-500" : "text-light-3"}`}
                    />
                    <span>
                      {rank.rakebackPercentage}%{" "}
                      <Trans id="rank_cases.rakeback">Rakeback</Trans>
                    </span>
                  </div>
                  <div className="flex items-center justify-between rounded bg-dark-3 px-4 py-3 text-sm font-medium text-light-3">
                    <span>
                      <Trans id="rank_cases.have.keys">Keys</Trans>
                    </span>
                    <span className="flex items-center gap-2 text-yellow-1">
                      <Key className="mr-1 size-4 " />
                      {rankKeysData[rank.id.toLowerCase()] === -1
                        ? 0
                        : rankKeysData[rank.id.toLowerCase()] || 0}
                    </span>
                  </div>
                  <div className="mt-1 flex gap-2">
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => handleInspectCase(rank.id)}
                      className="w-[89px] text-sm font-semibold"
                    >
                      <Trans id="rank_cases.inspect">Inspect</Trans>
                    </Button>
                    <Button
                      size="sm"
                      disabled={
                        userXP < rank.unlockXP ||
                        (rankKeysData[rank.id.toLowerCase()] || 0) <= 0
                      }
                      onClick={() => handleOpenCase(rank.id)}
                      className="w-full text-sm font-semibold"
                    >
                      <Trans id="rank_cases.claim">Claim</Trans>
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
