import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { twMerge } from "tailwind-merge";

import { Button } from "@/components/ui/button";
import { VolumeSlider } from "@/components/volume-slider";
import { Icons } from "@/constants/icons";
import { EBattleMode } from "@/features/battles/constants";
import type { ICase, ICaseBattle } from "@/features/battles/types";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import { cn } from "@/lib/utils";

import { Cases } from "./cases";

interface BattleHeaderProps {
  battle: ICaseBattle;
  currentRound: number;
  totalRounds: number | null;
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
    <div className="relative flex w-full flex-col justify-between gap-4 rounded-md ">
      <div className="grid w-full grid-cols-3">
        <div className="left relative z-10 flex items-center max-md:justify-between">
          <Link href="/battles/" className="relative">
            <Button
              size={"icon"}
              variant="ghost"
              className="relative font-semibold"
            >
              <ChevronLeft className="size-5" />
              Back
            </Button>
          </Link>
        </div>
        <div
          className={cn(
            "relative flex w-full items-center  overflow-hidden max-w-96 justify-start transition-all duration-300 ease-in-out",
            totalRounds && totalRounds <= 10 && "justify-center",
          )}
        >
          <div
            className={
              "absolute flex items-center transition-all duration-300 ease-in-out"
            }
            style={{
              transform:
                battle.state !== "FINISHED"
                  ? `translateX(calc(-${currentRound >= 5 ? 32 * (currentRound - 1) : 0}px + ${currentRound >= 5 && "50%"}))`
                  : "none",
            }}
          >
            {flatCases.map((_, index) => (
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

        <div className="flex items-center justify-end">
          <div className="relative">
            <Button variant="ghost" size="icon" onClick={handleCopyLink}>
              <Icons.Link className="size-5" />
            </Button>
            {showTooltip && (
              <div className="absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-gray-b px-3 py-1.5 text-sm font-medium text-white shadow-lg backdrop-blur-sm after:absolute after:left-1/2 after:top-full after:-translate-x-1/2 after:border-8 after:border-transparent after:border-t-gray-b">
                Link copied
              </div>
            )}
          </div>
          <VolumeSlider
            className="!relative !w-auto "
            sliderClassName="right-0 !bg-transparent"
            left
          />
          <Button
            variant="ghost"
            size="icon"
            className="relative"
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
            <Icons.Info className="size-5" />
          </Button>
        </div>
      </div>
      <div className="grid w-full grid-cols-3 ">
        <div className="flex w-max flex-col justify-center gap-3 text-sm">
          <span className="flex items-center gap-2 text-xs text-white/50">
            <Icons.CaseIcon />
            Battle Cost
          </span>
          <div className="flex items-center gap-2 text-sm font-bold text-white">
            <Icons.Coin />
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

        <div className="flex items-center justify-end gap-2">
          {/* <BattleModeBadge mode={battle?.mode ?? ""} /> */}
          {battle.isPrivate && (
            <div className="flex items-center justify-center gap-1 rounded-full bg-red-4 p-2 py-1 text-red-1">
              <Icons.TierLocked className="size-3.5" />
              Private
            </div>
          )}
          {battle.mode === EBattleMode.CURSED && (
            <div className="flex items-center justify-center gap-1 rounded-full bg-purple-1/20 p-2 py-1 text-purple-2">
              <Icons.BattleCursed className="size-3.5" />
              Cursed
            </div>
          )}
          {battle.mode === EBattleMode.TERMINAL && (
            <div className="flex items-center justify-center gap-1 rounded-full bg-yellow-4 p-2 py-1 text-gold-main">
              <Icons.Warning className="size-3.5" />
              Terminal
            </div>
          )}
          {battle.mode === EBattleMode.JACKPOT && (
            <div className="flex items-center justify-center gap-1 rounded-full bg-green-4 p-2 py-1 text-green-1">
              <Icons.clover className="size-3.5" />
              Jackpot
            </div>
          )}

          {/* {battle.isGoldenSpin && (
            <div className="flex items-center justify-center gap-1 p-2 py-1 rounded-full bg-yellow-4 text-gold-main">
              <Icons.Logo className="size-3.5" />
            </div>
          )} */}
        </div>
      </div>
    </div>
  );
};
