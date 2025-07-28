import { ChevronLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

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
  const { openModal } = useModal(EModalType.PROVABLY_FAIR);

  function handleCopyLink() {
    navigator.clipboard.writeText(window.location.href);
  }

  return (
    <div className="relative flex w-full flex-col justify-between gap-0 rounded-md">
      <div className=" flex w-full items-center justify-between ">
        <div className="relative z-10 flex items-center justify-between">
          <Link href="/battles/" className="relative">
            <Button
              variant="ghostLight"
              className="relative px-0 font-semibold transition-all duration-300 ease-in-out hover:px-3"
            >
              <ChevronLeft className="size-5" />
              Back
            </Button>
          </Link>
        </div>

        <div className="right-0 flex w-full items-center justify-end gap-1">
          <div className="relative">
            <Button variant="ghostLight" size="icon" onClick={handleCopyLink}>
              <LinkIcon className="size-5" />
            </Button>
          </div>
          <VolumeSlider
            className="!relative !w-auto"
            sliderClassName="right-0"
            variant="ghostLight"
            left
          />
          <Button
            variant="ghostLight"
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
          <span className="flex items-center gap-2 text-sm font-semibold leading-none text-light-2">
            <CaseIcon className="size-4" />
            <span>Battle Cost</span>
          </span>
          <div className="flex items-center gap-1.5 text-sm font-bold text-white">
            <Image
              src="/icons/coin.svg"
              alt=""
              className="size-3.5"
              width={16}
              height={16}
            />
            {battle.percentPaid < 1 && (
              <div className="text-light-3 line-through">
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
