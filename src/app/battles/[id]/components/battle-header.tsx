import { ChevronLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

import { Button } from "@/components/ui/button";
import { VolumeSlider } from "@/components/volume-slider";
import type { CaseBattleInterface } from "@/features/battles/types";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import CaseIcon from "@/icons/cases.svg";
import LinkIcon from "@/icons/link.svg";
import Safety from "@/icons/safety.svg";
import { cn } from "@/lib/utils";
import { commafy } from "@/utils/commafy";

import BattleBadges from "../../components/battle-badges";

interface BattleHeaderProps {
  battle: CaseBattleInterface;
}

export function BattleHeader({ battle }: BattleHeaderProps) {
  const [showTooltip, setShowTooltip] = useState(false);
  const { openModal } = useModal(EModalType.PROVABLY_FAIR);

  function handleCopyLink() {
    navigator.clipboard.writeText(window.location.href);
    setShowTooltip(true);
    setTimeout(() => setShowTooltip(false), 2000);
  }

  return (
    <div className="relative flex w-full flex-col justify-between gap-0 rounded-md">
      <div className=" flex w-full items-center justify-between ">
        <div className="relative z-10 flex items-center justify-between">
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

        <div className="rihgt-0 flex w-full items-center    justify-end  gap-1">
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
                id: battle.id,
                game: "Case Battle",
                eosBlockId: battle.eosBlockId,
                serverSeed: battle.serverSeed,
                timestampCreatedAt: battle.createdAt,
              })
            }
          >
            <Safety className="" />
          </Button>
        </div>
      </div>
      <div className="mt-5 flex w-full items-center justify-between">
        <div className="flex w-max flex-col justify-center gap-3">
          <span className="flex items-center gap-2 text-sm font-medium text-light-3">
            <CaseIcon className="size-4" />
            Battle Cost
          </span>
          <div className="flex items-center gap-1 text-sm font-bold text-white">
            {/* <Coin className="size-3 md:size-3.5" /> */}
            <Image
              src="/icons/coin.svg"
              alt=""
              className="size-3 md:size-3.5"
              width={16}
              height={16}
            />
            {battle.percentPaid < 1 && (
              <div className="text-light-4 line-through">
                {battle.percentPaid < 1 &&
                  commafy(battle.joinCost / battle.percentPaid)}
              </div>
            )}
            <span
              className={cn(
                "font-bold text-white",
                battle.isFunded ||
                  (battle.percentPaid < 1 && "text-green-1 ml-1"),
              )}
            >
              {commafy(battle.joinCost)}
            </span>

            {/* <span>{battle.joinCost.toFixed(2)}</span> */}
          </div>
        </div>

        <BattleBadges
          battle={battle}
          className="flex items-center justify-end gap-2 text-sm font-medium"
        />
      </div>
    </div>
  );
}
