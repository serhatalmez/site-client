import { Key } from "lucide-react";
import Image from "next/image";
import React from "react";

import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import { cn } from "@/lib/utils";
import { rankToGradient } from "@/utils/role-to-color";

interface CaseDisplayProps {
  selectedRank: string;
  currentRank: string;
  handleInspectRankCase: () => void;
  handleOpenRankCase: () => void;
  isSelectedRankHigher: (selectedRank: string, currentRank: string) => boolean;
  keys: number;
}

const CaseDisplay: React.FC<CaseDisplayProps> = ({
  selectedRank,
  currentRank,
  isSelectedRankHigher,
  keys,
  handleInspectRankCase,
  handleOpenRankCase,
}) => {
  return (
    <div
      className={cn(
        `relative mt-10 md:mt-20 w-full rounded p-px bg-gradient-to-r ${rankToGradient(selectedRank)} via-transparent via-20% `,
      )}
    >
      <div className="relative w-full rounded border border-gray-secondary bg-gray-secondary">
        <div className="absolute inset-0 overflow-hidden rounded">
          <div
            className={cn(
              `absolute -left-6 size-48 bg-gradient-to-r ${rankToGradient(selectedRank)} opacity-30 blur-2xl z-10`,
            )}
          />
          <div className="absolute inset-0 grid auto-rows-[2.5rem] grid-cols-[repeat(auto-fill,2.5rem)] gap-2">
            <div className="absolute inset-0 bg-gradient-to-t from-gray-main to-transparent" />
            {[...Array(100)].map((_, i) => (
              <Icons.Logo key={i} className="size-10 text-gray-700" />
            ))}
            <div className="absolute inset-0 bg-gradient-to-b from-gray-main to-transparent" />
          </div>
        </div>

        <div className="relative z-10 flex flex-col gap-8 p-4 md:flex-row md:items-center">
          {/* Case Image Section */}
          <div className="relative -mt-8 md:-mb-8 md:-ml-16 md:-mt-40">
            <Image
              src={`https://cdn.csgold.bet/assets/v2/rewards/${selectedRank}.png`}
              alt={`${selectedRank} Case`}
              priority
              width={96}
              height={96}
              className="pointer-events-none w-full md:w-[28rem]"
            />
          </div>
          {/* Content Section */}
          <div className="flex w-full flex-1 flex-col gap-4 overflow-hidden md:-ml-20">
            <div className="flex flex-col gap-2">
              <div className="flex items-center gap-2">
                <h2 className="text-xl font-bold text-white md:text-2xl">
                  {selectedRank.charAt(0).toUpperCase() + selectedRank.slice(1)}{" "}
                  Case
                </h2>
                <div className="relative size-6 md:h-7 md:w-8">
                  <Image
                    src={`https://cdn.csgold.bet/assets/v2/ICONS/${selectedRank.toLowerCase()}.webp`}
                    alt="badge"
                    fill
                    className="object-contain"
                  />
                </div>
              </div>
              <p className="text-sm text-foreground">
                The higher your VIP Rank is, the better your VIP Case Rewards
                get, which you can open every 1 hour.
                <br />
                <span className="inline-flex items-center rounded bg-dark-main p-2 text-xs text-foreground shadow-dark-secondary-box">
                  <Key className="mr-1 size-4 text-gold-light" />
                  {keys} remaining
                </span>
              </p>
            </div>
            <div className="flex flex-col gap-3">
              <div className="flex flex-col gap-3 md:flex-row">
                <Button
                  variant={
                    isSelectedRankHigher(selectedRank, currentRank)
                      ? "secondary"
                      : "default"
                  }
                  size="sm"
                  onClick={
                    isSelectedRankHigher(selectedRank, currentRank)
                      ? undefined
                      : handleOpenRankCase
                  }
                  className="w-full md:w-32"
                  disabled={isSelectedRankHigher(selectedRank, currentRank)}
                >
                  {isSelectedRankHigher(selectedRank, currentRank)
                    ? "Level Up to unlock"
                    : "View rank case"}
                </Button>

                <Button
                  variant="secondary"
                  size="sm"
                  onClick={handleInspectRankCase}
                  className="w-full md:w-32"
                >
                  Inspect Case
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CaseDisplay;
