import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { twMerge } from "tailwind-merge";

import { Button } from "@/components/ui/button";
import { VolumeSlider } from "@/components/volume-slider";
import { EBattleMode } from "@/features/battles/constants";
import type { ICase, ICaseBattle } from "@/features/battles/types";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import BattleCursed from "@/icons/battle_cursed.svg";
import Bolt from "@/icons/bolt.svg";
import CaseIcon from "@/icons/cases.svg";
import Clover from "@/icons/clover.svg";
import Coin from "@/icons/coin.svg";
import LinkIcon from "@/icons/link.svg";
import Logo from "@/icons/logo.svg";
import Safety from "@/icons/safety.svg";
import TierLocked from "@/icons/tier_locked.svg";
import Warning from "@/icons/warning.svg";
import { cn } from "@/lib/utils";

import { Cases } from "./cases";

interface BattleHeaderProps {
  battle: ICaseBattle;
  currentRound: number;
  totalRounds: number | null;
}

interface ECaseCounterProps {
  totalRounds: number | null;
  state: BattleState;
  currentRound: number;
  cases: ICase[];
  className?: string;
}

type BattleState = "PREPARING" | "FINISHED" | "PLAYING";

const States: Record<BattleState, { label: string; color: string }> = {
  PREPARING: {
    label: "Preparing",
    color: "text-foreground",
  },
  FINISHED: {
    label: "Finished",
    color: "text-foreground",
  },
  PLAYING: {
    label: "Playing",
    color: "text-foreground",
  },
} as const;

const CaseCounter: React.FC<ECaseCounterProps> = ({
  totalRounds,
  state,
  currentRound,
  cases,
  className,
}) => {
  return (
    <div
      className={cn(
        "flex items-center overflow-hidden max-w-[308px] relative ",
        totalRounds && totalRounds <= 10 && "justify-center",
        className,
      )}
    >
      <div
        className={
          "absolute flex items-center transition-all duration-300 ease-in-out"
        }
        style={{
          transform:
            state !== "FINISHED"
              ? `translateX(calc(-${currentRound >= 10 ? 32 * (currentRound + 5) : 0}px + ${currentRound >= 10 && "320px"}))`
              : "none",
        }}
      >
        {cases.map((_, index) => (
          <div className="flex items-center" key={index}>
            {/* This is a gap */}
            <div
              className={cn("h-px w-3 bg-dark-1", index === 0 && "hidden")}
            ></div>
            {/* This is a case count */}
            <div
              key={"case-count-" + index}
              className={cn(
                "bg-dark-1 text-light-3 rounded size-5 flex items-center justify-center text-xs font-bold",
                index === currentRound && "bg-light-3 text-light-1",
              )}
            >
              {index + 1}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export const BattleHeader: React.FC<BattleHeaderProps> = ({
  battle,
  currentRound,
  totalRounds,
}) => {
  const [showTooltip, setShowTooltip] = useState(false);
  const { openModal } = useModal(EModalType.PROVABLY_FAIR);
  const state = States[battle.state as BattleState];

  const flatCases = battle.cases.reduce<ICase[]>((acc, caseItem) => {
    return acc.concat(Array(caseItem.amount || 1).fill(caseItem));
  }, []);

  const currentCase = flatCases[currentRound];

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setShowTooltip(true);
    setTimeout(() => setShowTooltip(false), 2000);
  };

  return (
    <div className="relative flex w-full flex-col justify-between gap-4 rounded-md">
      <div className="grid w-full grid-cols-3 max-md:grid-cols-2">
        <div className="relative z-10 flex items-center max-md:justify-between">
          <Link href="/battles/" className="relative">
            <Button
              variant="ghost"
              className="relative px-0 font-semibold transition-all duration-300 ease-in-out hover:px-3"
            >
              <ChevronLeft className="size-5" />
              Back
            </Button>
          </Link>
        </div>

        <CaseCounter
          totalRounds={totalRounds}
          state={battle.state}
          currentRound={currentRound}
          cases={flatCases}
          className="max-md:hidden"
        />

        <div className="flex items-center justify-end gap-1">
          <div className="relative">
            <Button variant="ghost" size="icon" onClick={handleCopyLink}>
              <LinkIcon className="size-5" />
            </Button>
            {showTooltip && (
              <div className="absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-gray-b px-3 py-1.5 text-sm font-medium text-white shadow-lg backdrop-blur-sm after:absolute after:left-1/2 after:top-full after:-translate-x-1/2 after:border-8 after:border-transparent after:border-t-gray-b">
                Link copied
              </div>
            )}
          </div>
          <VolumeSlider
            className="!relative !w-auto "
            sliderClassName="right-0"
            left
          />
          <Button
            variant="ghost"
            size="icon"
            className="relative !px-0 duration-300 ease-in-out hover:px-3"
            onClick={() =>
              openModal({
                id: battle?.id,
                game: "Case Battle",
                eosBlockId: battle?.eosBlockId,
                serverSeed: battle?.serverSeed,

                timestampCreatedAt: battle?.createdAt,
              })
            }
          >
            <Safety className="" />
          </Button>
        </div>
      </div>
      <div className="grid w-full grid-cols-3 max-md:grid-cols-2">
        <div className="flex w-max flex-col justify-center gap-3">
          <span className="flex items-center gap-2 text-sm text-light-2">
            <CaseIcon className="size-4" />
            Battle Cost
          </span>
          <div className="flex items-center gap-2 text-sm font-bold text-white">
            <Coin className="size-[18px]" />
            {battle?.joinCost}
          </div>
        </div>
        <div
          className={twMerge(
            "flex items-center justify-center gap-4 max-md:hidden max-w-96 w-full mask-right",
            battle.state === "FINISHED" && "opacity-25",
          )}
        >
          <Cases
            cases={battle.cases}
            currentRound={currentRound}
            selector={false}
            noBorder
          />
        </div>

        <div className="flex items-center justify-end gap-2 text-sm font-medium">
          {battle.isPrivate && (
            <div className="flex size-8 items-center justify-center rounded-full bg-red-4 px-2 py-1">
              <TierLocked className="size-4 text-red-1" />
            </div>
          )}
          {battle.isGoldenSpin && (
            <div className="flex size-8 items-center justify-center rounded-full bg-yellow-4 p-2">
              <Logo className="size-4 text-gold-main" />
            </div>
          )}
          {battle.isFastSpin && (
            <div className="flex size-8 items-center justify-center rounded-full bg-yellow-4 p-2">
              <Bolt className="fill-gold-main text-gold-main" />
            </div>
          )}
          {battle.isCrazy && (
            <div className="flex h-8 items-center justify-center gap-1.5 rounded-full bg-[#38325A] px-3  py-2 text-purple-2">
              <BattleCursed className="size-4" />
              Cursed
            </div>
          )}
          {battle.mode === EBattleMode.TERMINAL && (
            <div className="flex h-8 items-center justify-center gap-1 rounded-full bg-yellow-4 px-3 py-2 text-gold-main">
              <Warning className="size-4" />
              Terminal
            </div>
          )}
          {battle.mode === EBattleMode.JACKPOT && (
            <div className="flex h-8 items-center justify-center gap-1.5 rounded-full bg-green-4 px-3 py-2 text-green-1">
              <Clover className="size-4" />
              Jackpot
            </div>
          )}
        </div>
      </div>
      <CaseCounter
        totalRounds={totalRounds}
        state={battle.state}
        currentRound={currentRound}
        cases={flatCases}
        className="h-6 md:hidden"
      />
      <div className="h-16 md:hidden">
        <Cases
          cases={battle.cases}
          currentRound={currentRound}
          selector={false}
          noBorder
        />
      </div>
    </div>
  );
};
