import { Trans } from "@lingui/react/macro";
import { ChevronLeft, ChevronRight, Key } from "lucide-react";
import Image from "next/image";
import React, { useState } from "react";

import { Carousel, CarouselContent, CarouselItem } from "@/components/carousel";
import { Button } from "@/components/ui/button";
import { levelData } from "@/features/app/constants/level";
import TierLocked from "@/icons/tier_locked.svg";
import { cn } from "@/lib/utils";
import { rankToColor } from "@/utils/role-to-color";
import type { LevelInfo, LevelTier } from "@/types/level";
interface RankCase {
  id: string;
  name: string;
  gradientColor: string;
  iconUrl: string;
  caseImageUrl?: string;
  requirement: string;
  unlockXP: number;
  rakebackPercentage: number;
}

interface RankCasesProps {
  handleInspectCase: (caseId: string) => void;
  handleOpenCase: (caseId: string) => void;
  userXP: number;
  rankKeysData?: Record<string, { keysAmount: number; imageUrl: string }>;
}

const RankCases: React.FC<RankCasesProps> = ({
  handleInspectCase,
  handleOpenCase,
  userXP,
  rankKeysData = {},
}) => {
  const [carouselIndex, setCarouselIndex] = useState(0);

  const ranks: RankCase[] = (() => {
    const tierMap = new Map<LevelTier, LevelInfo>();

    levelData.forEach((level) => {
      const existing = tierMap.get(level.tier);
      if (!existing || level.level < existing.level) {
        tierMap.set(level.tier, level);
      }
    });

    return Array.from(tierMap.values())
      .sort((a, b) => a.level - b.level)
      .map((level) => ({
        id: level.tier.toLowerCase(),
        name: level.tier,
        gradientColor: rankToColor(level.tier),
        iconUrl: rankKeysData[level.tier.toLowerCase()]?.imageUrl,
        requirement: level.xp === 0 ? "New User" : String(level.xp),
        unlockXP: level.xp,
        rakebackPercentage: 15,
      }));
  })();

  return (
    <div className="mb-8 flex w-full flex-col">
      <div className="mb-3 flex items-center justify-between">
        <span className="text-xs text-light-4 font-semibold">Level Cases</span>
        <div className="flex gap-4">
          <Button
            variant="link"
            disabled={carouselIndex === 0}
            onClick={() =>
              setCarouselIndex((prev) => (prev > 0 ? prev - 1 : prev))
            }
          >
            <ChevronLeft className="size-5" />
          </Button>
          <Button
            variant="link"
            disabled={carouselIndex >= ranks.length - 1}
            onClick={() =>
              setCarouselIndex((prev) =>
                prev < ranks.length - 1 ? prev + 1 : prev,
              )
            }
          >
            <ChevronRight className="size-5" />
          </Button>
        </div>
      </div>

      <Carousel
        className="relative"
        index={carouselIndex}
        onIndexChange={setCarouselIndex}
        edgeGradient
      >
        <CarouselContent className="gap-3">
          {ranks.map((rank, index) => (
            <CarouselItem key={rank.id} className="flex-none min-w-[239px]">
              <div className="flex flex-col items-center gap-4">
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

                  {rank.id !== "atlas" && (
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
                    background: `linear-gradient(180deg, #242B32 0%, ${rank.gradientColor}66 55%)`,
                  }}
                >
                  <div className="relative mb-6">
                    <div className="relative flex h-36 w-full items-center justify-center overflow-hidden rounded-md">
                      <Image
                        src={
                          rankKeysData[rank.id.toLowerCase()]?.imageUrl ||
                          rank.caseImageUrl ||
                          "/assets/cases/default_case.webp"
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
                            {rankKeysData[rank.id.toLowerCase()]?.keysAmount ===
                            -1
                              ? 0
                              : rankKeysData[rank.id.toLowerCase()]
                                  ?.keysAmount || 0}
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
                          (rankKeysData[rank.id.toLowerCase()]?.keysAmount ||
                            0) <= 0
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
            </CarouselItem>
          ))}
        </CarouselContent>
      </Carousel>
    </div>
  );
};

export default RankCases;
