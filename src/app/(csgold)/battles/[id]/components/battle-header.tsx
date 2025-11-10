import { t } from "@lingui/core/macro";
import { Trans } from "@lingui/react/macro";
import { ChevronLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { VolumeSlider } from "@/components/volume-slider";
import { BattleModeIcons } from "@/features/battles/constants";
import type {
  CaseBattleInterface,
  CaseWithSkinsInterface,
} from "@/features/battles/types";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import LinkIcon from "@/icons/link.svg";
import Safety from "@/icons/safety.svg";
import { cn } from "@/lib/utils";
import { commafy } from "@/utils/commafy";

import BattleBadges from "../../components/battle-badges";
import { getBattleMode } from "../../utils/get-battle-mode";
import CaseCounter from "./case-counter";
import Cases from "./cases";

interface BattleHeaderProps {
  battle: CaseBattleInterface;
  totalRounds: number;
  currentRound: number;
  flatCases: CaseWithSkinsInterface[];
}

export function BattleHeader({
  battle,
  totalRounds,
  currentRound,
  flatCases,
}: BattleHeaderProps) {
  const mode = getBattleMode(battle);

  const Icon = BattleModeIcons[mode as keyof typeof BattleModeIcons];

  const { openModal } = useModal(EModalType.PROVABLY_FAIR);

  function handleCopyLink() {
    navigator.clipboard.writeText(window.location.href);
  }

  return (
    <div className="relative flex w-full flex-col">
      <div className="relative flex w-full items-center justify-between">
        <div className="relative z-10 flex items-center justify-between">
          <Link href="/battles/" className="relative">
            <Button
              variant="ghost"
              className="relative px-0 font-semibold transition-all duration-300 ease-in-out hover:px-3"
              mobileSize="sm"
            >
              <ChevronLeft className="size-5" />
              <Trans id="battle.back">Back</Trans>
            </Button>
          </Link>
        </div>
        <div className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
          <CaseCounter totalRounds={totalRounds} currentRound={currentRound} />
        </div>

        <div className="right-0 flex w-full items-center justify-end gap-1">
          <div className="relative">
            <Button
              variant="ghost"
              size="icon"
              onClick={handleCopyLink}
              mobileSize={"sm-icon"}
            >
              <LinkIcon className="size-5" />
            </Button>
          </div>
          <VolumeSlider
            className="!relative !w-auto"
            sliderClassName="right-0"
            variant="ghost"
            mobileSize={"sm-icon"}
            left
          />
          <Button
            variant="ghost"
            size="icon"
            mobileSize={"sm-icon"}
            className="relative !px-0 duration-300 ease-in-out hover:px-3"
            onClick={() =>
              openModal({
                id: battle.id,
                game: t`Case Battle`,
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
      <div className="relative mt-5 flex w-full items-center justify-between">
        <div className="flex w-max flex-col justify-center gap-3">
          <div className={"flex items-center gap-2 text-sm"}>
            <Icon className={"size-3.5 text-light-3"} />
            <span className="flex items-center gap-2 text-sm font-semibold leading-none text-light-3">
              <span>
                <Trans id="battle.cost">Battle Cost</Trans>
              </span>
            </span>
          </div>

          <div className="flex items-center gap-2 text-sm font-bold text-white">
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
                battle.isFunded
                  ? "text-green-1"
                  : battle.percentPaid < 1 && "text-green-1 ml-1",
              )}
            >
              {commafy(
                battle.joinCost *
                  (1 - (battle.isFunded ? battle.percentFunded : 0)),
              )}
            </span>
          </div>
        </div>
        <div className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2">
          <Cases
            flatCases={flatCases}
            currentRound={currentRound}
            noBorder
            isTile={false}
          />
        </div>

        <BattleBadges
          battle={battle}
          className="flex items-center justify-end gap-2 text-sm font-medium"
        />
      </div>
    </div>
  );
}
