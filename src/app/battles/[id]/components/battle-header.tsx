import { t } from "@lingui/core/macro";
import { Trans } from "@lingui/react/macro";
import { ChevronLeft } from "lucide-react";
import Image from "next/image";
import Link from "next/link";

import { Button } from "@/components/ui/button";
import { VolumeSlider } from "@/components/volume-slider";
import {
  BattleModeColors,
  BattleModeIcons,
  BattleModeTexts,
} from "@/features/battles/constants";
import type {
  CaseBattleInterface,
  CaseWithSkinsInterface,
} from "@/features/battles/types";
import { EModalType } from "@/features/modal/types";
import { useModal } from "@/hooks/useModal";
import Sports from "@/icons/sports.svg";
import { cn } from "@/lib/utils";
import { commafy } from "@/utils/commafy";
import BattleBadges from "../../components/battle-badges";
import { getBattleMode } from "../../utils/get-battle-mode";
import CaseCounter from "./case-counter";
import Cases from "./cases";
import GameHeader from "@/components/game-header";
import { GameType } from "@/features/site/types";
import { i18n } from "@lingui/core";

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

  return (
    <div className="relative flex w-full flex-col gap-4">
      <GameHeader game={GameType.CASE_BATTLES} />

      <div className="relative bg-dark-1 px-6 py-1 rounded-lg flex w-full items-center justify-between h-[72px]">
        <div className="absolute left-1/2 top-1/2 z-20 -translate-x-1/2 -translate-y-1/2 bg-dark-4 p-1 rounded-xl md:w-[550px] flex gap-2  ">
          <Cases
            flatCases={flatCases}
            currentRound={currentRound}
            isTile={false}
          />
        </div>
        <div className="flex items-center gap-4 justify-center">
          <div className={cn("inline-flex items-center gap-1.5", colorText)}>
            <Icon className="size-3.5" />
            <span className="font-bold text-sm capitalize text-white">
              {i18n._(modeTextConfig.label)}
            </span>
          </div>
          <div className="inline-block my-1 w-0.5 self-stretch bg-light-4" />
          <div className="inline-flex gap-2 items-center">
            <span className="text-sm font-medium text-light-3">
              <Trans id="battle.cost">Battle Cost</Trans>
            </span>

            <span className="inline-flex items-center gap-1.5 text-sm font-medium text-white">
              <Sports className="size-3.5" />
              {battle.percentPaid < 1 && (
                <span className="text-light-3 line-through">
                  {battle.percentPaid < 1 &&
                    commafy(battle.joinCost / battle.percentPaid)}
                </span>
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
