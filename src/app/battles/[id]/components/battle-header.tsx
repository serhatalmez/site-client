import { t } from "@lingui/core/macro";
import { Trans } from "@lingui/react/macro";
import { ChevronLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { CoinDisplayer } from "@/components/coin-displayer";
import GameHeader from "@/components/game-header";
import { Button } from "@/components/ui/button";
import { VolumeSlider } from "@/components/volume-slider";
import {
  BattleModeColors,
  BattleModeIcons,
  BattleModeTexts,
  BattleStates,
} from "@/features/battles/constants";
import type {
  CaseBattleInterface,
  CaseWithSkinsInterface,
} from "@/features/battles/types";
import { EModalType } from "@/features/modal/types";
import { GameType } from "@/features/site/types";
import { useModal } from "@/hooks/useModal";
import Sports from "@/icons/sports.svg";
import { cn } from "@/lib/utils";
import { commafy } from "@/utils/commafy";
import { i18n } from "@lingui/core";
import { data } from "motion/react-m";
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
  const colorText = BattleModeColors[mode as keyof typeof BattleModeColors];

  const modeTextConfig = BattleModeTexts[mode as keyof typeof BattleModeTexts];

  const statusText = (() => {
    switch (battle.state) {
      case BattleStates.PREPARING:
        return t`Waiting for players`;
      case BattleStates.COUNTDOWN:
        return t`Starting`;
      case BattleStates.CANCELED:
        return t`Canceled`;
      case BattleStates.PLAYING:
        return `${i18n._(t`Round`)} ${currentRound + 1} / ${totalRounds}`;
      case BattleStates.FINISHED:
        return t`Finished`;
      default:
        return "";
    }
  })();

  return (
    <div className="relative flex w-full flex-col gap-4">
      <GameHeader
        game={GameType.CASE_BATTLES}
        left={
          <Button href="/battles" variant={"link"} size={"sm-icon"}>
            <ChevronLeft /> Back to Battles
          </Button>
        }
        additionalData={{
          id: battle.id,
          eosBlockId: battle.eosBlockId,
          serverSeed: battle.serverSeed,
        }}
      />

      <div className="relative rounded-lg flex w-full items-center justify-between bg-dark-1 flex-col py-1.5 max-md:pt-0">
        <div className="flex size-full items-center justify-between px-6 h-[64px]">
          <div className="max-md:hidden absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 bg-dark-4 rounded-xl md:w-[484px]">
            <Cases
              flatCases={flatCases}
              currentRound={currentRound}
              isTile={false}
              battle={battle}
            />
          </div>
          <div className="flex items-center gap-4 justify-center">
            <div className={cn("inline-flex items-center gap-2", colorText)}>
              <Icon className="size-3" />
              <span className="font-semibold text-sm capitalize text-white">
                {i18n._(modeTextConfig.label)}
              </span>
            </div>

            <div
              className={cn(
                "inline-block my-1 w-0.5 self-stretch bg-light-5 rounded-full",
                battle.state !== BattleStates.PLAYING && "max-md:hidden",
              )}
            />
            <span className="text-sm font-medium max-md:hidden text-light-3">
              {statusText}
            </span>
          </div>
          <div className="flex items-center gap-4 justify-center">
            <BattleBadges
              battle={battle}
              className="flex items-center justify-end gap-2 text-sm font-medium"
            />
            <div className="inline-block my-1 w-0.5 rounded-full self-stretch bg-light-5" />
            <div className="inline-flex gap-2 items-end">
              <span className="text-sm font-medium max-md:hidden text-light-3">
                <Trans id="battle.cost">Battle Cost</Trans>
              </span>

              <CoinDisplayer
                amount={
                  battle.joinCost *
                  (1 - (battle.isFunded ? battle.percentFunded : 0))
                }
              />
            </div>
          </div>
        </div>
        <div className="w-full px-1.5 pt-0 md:hidden">
          <div className="bg-dark-4 rounded-lg">
            <Cases
              flatCases={flatCases}
              currentRound={currentRound}
              isTile={false}
              battle={battle}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
