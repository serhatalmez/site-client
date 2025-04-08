import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { twMerge } from "tailwind-merge";

import { Button } from "@/components/ui/button";
import { VolumeSlider } from "@/components/volume-slider";
import { Icons } from "@/constants/icons";
import type { ICase, ICaseBattle } from "@/features/battles/types";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import { cn } from "@/lib/utils";

import { BattleModeBadge } from "./battle-mode-badge";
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
    <div className="relative flex flex-col justify-between w-full gap-4 rounded-md ">
      <div className="flex justify-between w-full">
        <div className="relative z-10 flex items-center left max-md:justify-between">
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

        {/* <div
          className={twMerge(
            "flex items-center justify-center gap-4 max-md:hidden",
            battle.state === "FINISHED" && "opacity-25",
          )}
        >
          <Cases
            cases={battle.cases}
            currentRound={currentRound}
            battle={battle}
            selector={false}
          />
        </div> */}
        <div className="flex items-center ">
          {battle.cases.map((_, index) => (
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
                )}
              >
                {index + 1}
              </div>
            </div>
          ))}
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
                publicSeed: battle?.publicSeed,
                timestampCreatedAt: battle?.createdAt,
              })
            }
          >
            <Icons.Info className="size-5" />
          </Button>
        </div>
      </div>
      {/* <div className="w-full h-px bg-gray-secondary"></div> */}
      <div className="flex items-center justify-between w-full">
        <div className="flex flex-col items-start justify-start gap-3 text-sm w-max">
          <span className="flex items-center gap-2 text-xs text-white/50">
            <Icons.CaseIcon />
            Battle Cost
          </span>
          <div className="flex items-center gap-2 text-sm font-bold text-white">
            <Icons.Coin />
            {battle?.joinCost}
          </div>
        </div>
        {/* <div className="flex gap-3">
          <div className="items-center hidden px-6 py-2 text-sm text-center rounded min-w-10 bg-gray-secondary text-foreground shadow-gray md:flex">
            {BattlePlayerModeTexts[battle.playerMode]}
          </div>

          <div className="flex items-center px-3 py-2 text-sm text-center rounded min-w-10 bg-gray-secondary text-foreground shadow-gray">
            {currentRound + 1}/{totalRounds}
          </div>
        </div> */}

        <div
          className={twMerge(
            "flex items-center justify-center gap-4 max-md:hidden",
            battle.state === "FINISHED" && "opacity-25",
          )}
        >
          <Cases
            cases={battle.cases}
            currentRound={currentRound}
            selector={false}
          />
        </div>

        {/* <div className="absolute inset-x-0 flex items-center justify-center">
          {currentCase ? (
            <motion.div
              key={`${currentCase.id}-currentCase`}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              className="flex items-center gap-2 px-3 py-2"
            >
              <span className="flex flex-col items-center">
                <span className="text-sm text-foreground">
                  {currentCase.name}
                </span>
                <span className="flex items-center gap-1 text-sm text-white">
                  <Icons.Coin className="size-3.5 text-gold-main" />
                  {commafy(currentCase.price)}
                </span>
              </span>
            </motion.div>
          ) : (
            <div className={twMerge("text-sm", States.PLAYING.color)}>
              {state.label}
            </div>
          )}
        </div> */}
        <div className="flex items-center gap-2">
          <BattleModeBadge mode={battle?.mode ?? ""} />
        </div>
      </div>
    </div>
  );
};
