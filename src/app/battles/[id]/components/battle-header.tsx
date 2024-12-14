import { ChevronLeft } from "lucide-react";
import Link from "next/link";
import { useState } from "react";
import { twMerge } from "tailwind-merge";

import { Button } from "@/components/ui/button";
import { VolumeSlider } from "@/components/volume-slider";
import { Icons } from "@/constants/icons";
import { useIsMobile } from "@/features/app/hooks/useMobile";
import type { ICase, ICaseBattle } from "@/features/battles/types";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import { commafy } from "@/utils/commafy";

import { Cases } from "./cases";

interface BattleHeaderProps {
  battle: ICaseBattle;
  isEnded: boolean;
  currentRound: number;
  totalRounds: number | null;
}

export const BattleHeader: React.FC<BattleHeaderProps> = ({
  battle,
  isEnded,
  currentRound,
  totalRounds,
}) => {
  const [showTooltip, setShowTooltip] = useState(false);
  const { openModal } = useModal(EModalType.INFO_BATTLE);
  const isMobile = useIsMobile();

  const handleCopyLink = () => {
    navigator.clipboard.writeText(window.location.href);
    setShowTooltip(true);
    setTimeout(() => setShowTooltip(false), 2000);
  };

  return (
    <div className="relative flex min-h-16 w-full justify-between">
      <div className="left flex items-center max-md:justify-between">
        <Link href="/battles/">
          <Button size={"icon"} variant="secondary">
            <ChevronLeft className="size-5" />
          </Button>
        </Link>
        <div className="flex flex-col items-end justify-center max-md:visible md:hidden">
          <span className="flex items-center justify-end gap-1 text-end">
            <Icons.Coin className="size-4" />
            <span className="text-white">{commafy(battle?.joinCost)}</span>
          </span>
          <span className="text-xs font-thin text-white/50">Join cost</span>
        </div>
      </div>

      <div
        className={twMerge(
          "flex items-center justify-center gap-4 max-md:hidden",
          isEnded && "opacity-25",
          !isMobile && "absolute inset-x-0 top-1/2 transform -translate-y-1/2",
        )}
      >
        <div className="flex flex-col items-end justify-center">
          <span className="flex items-center justify-end gap-1 text-end">
            <Icons.Coin className="size-4" />
            <span className="text-white">{commafy(battle?.joinCost)}</span>
          </span>
          <span className="text-xs font-thin text-white/50">Join cost</span>
        </div>
        <Cases
          cases={battle?.cases as ICase[]}
          currentRound={currentRound}
          selector={false}
        />
        <div className="text-thin text-sm text-white">
          {currentRound + 1}/{totalRounds}
        </div>
      </div>

      <div className="flex items-center justify-end gap-4">
        <div className="relative">
          <Button variant="secondary" size="icon" onClick={handleCopyLink}>
            <Icons.Share className="size-5" />
          </Button>
          {showTooltip && (
            <div className="absolute bottom-full left-1/2 mb-2 -translate-x-1/2 whitespace-nowrap rounded-md bg-gray-17 px-3 py-1.5 text-sm font-medium text-white shadow-lg backdrop-blur-sm after:absolute after:left-1/2 after:top-full after:-translate-x-1/2 after:border-8 after:border-transparent after:border-t-gray-17">
              Link copied
            </div>
          )}
        </div>
        <Button
          variant="secondary"
          size="icon"
          onClick={() =>
            openModal({
              battleId: battle?.id,
              eosBlockId: battle?.eosBlockId,
              serverSeed: battle?.serverSeed,
              publicSeed: battle?.publicSeed,
              createdAt: battle?.createdAt,
            })
          }
        >
          <Icons.Info className="size-5" />
        </Button>
        <VolumeSlider
          className="!relative !w-auto"
          buttonSize="size-10"
          sliderClassName="right-0"
        />
      </div>
    </div>
  );
};
