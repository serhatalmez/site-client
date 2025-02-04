import { motion } from "framer-motion";
import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { twMerge } from "tailwind-merge";

import { Button } from "@/components/ui/button";
import { VolumeSlider } from "@/components/volume-slider";
import { Icons } from "@/constants/icons";
import { BattlePlayerModeTexts } from "@/features/battles/constants";
import type { ICase, ICaseBattle } from "@/features/battles/types";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import { commafy } from "@/utils/commafy";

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
    <div className="relative flex w-full flex-col justify-between gap-4 rounded-md bg-dark-secondary p-4">
      <div className="flex w-full justify-between">
        <div className="left relative z-10 flex items-center max-md:justify-between">
          <Link href="/battles/" className="relative">
            <Button size={"icon"} variant="secondary" className="relative">
              <ChevronLeft className="size-5" />
            </Button>
          </Link>
        </div>

        <div
          className={twMerge(
            "flex items-center justify-center gap-4 max-md:hidden",
            battle.state === "FINISHED" && "opacity-25",
          )}
        >
          <div className="flex flex-col items-center text-sm">
            <span className="text-xs text-white/50">Battle Cost</span>
            <div className="flex items-center gap-1 text-sm font-medium text-gold-main">
              <Icons.Coin />
              {battle?.joinCost}
            </div>
          </div>

          <Cases
            cases={battle.cases}
            currentRound={currentRound}
            selector={false}
          />
        </div>

        <div className="flex items-center justify-end gap-4">
          <div className="relative">
            <Button variant="secondary" size="icon" onClick={handleCopyLink}>
              <Icons.Share className="size-5" />
            </Button>
            {showTooltip && (
              <div className="absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-gray-b px-3 py-1.5 text-sm font-medium text-white shadow-lg backdrop-blur-sm after:absolute after:left-1/2 after:top-full after:-translate-x-1/2 after:border-8 after:border-transparent after:border-t-gray-b">
                Link copied
              </div>
            )}
          </div>
          <Button
            variant="secondary"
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
          <VolumeSlider
            className="!relative !w-auto"
            buttonSize="size-10"
            sliderClassName="right-0"
            left
          />
        </div>
      </div>
      <div className="h-px w-full bg-gray-secondary"></div>
      <div className="flex w-full justify-between">
        <div className="flex gap-4">
          <div className="flex min-w-10 items-center rounded-md bg-gray-secondary px-3 py-2 text-center text-sm font-thin text-foreground shadow-inner-sm">
            {BattlePlayerModeTexts[battle.playerMode]}
          </div>
          <div className="flex min-w-10 items-center rounded-md bg-gray-secondary px-3 py-2 text-center text-sm font-thin text-foreground shadow-inner-sm">
            {currentRound + 1}/{totalRounds}
          </div>
        </div>

        <div className="absolute inset-x-0 flex items-center justify-center">
          {currentCase ? (
            <motion.div
              key={`${currentCase.id}-currentCase`}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              className="flex items-center gap-2 px-3 py-2"
            >
              <span className="flex flex-row items-center gap-2">
                <span className="text-sm text-foreground">
                  {currentCase.name}
                </span>
                <span className="flex items-center gap-1 text-sm text-white">
                  <Icons.Coin className="size-5 text-gold-main" />
                  {commafy(currentCase.price)}
                </span>
              </span>
            </motion.div>
          ) : (
            <div className={twMerge("text-sm", States.PLAYING.color)}>
              {state.label}
            </div>
          )}
        </div>
        <div className="flex items-center gap-2">
          <BattleModeBadge mode={battle?.mode ?? ""} />
        </div>
      </div>
    </div>
  );
};
