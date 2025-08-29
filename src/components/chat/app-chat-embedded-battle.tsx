"use client";

import { Trans } from "@lingui/react/macro";
import { useRouter } from "next/navigation";
import React from "react";

import { BattleModeIcons } from "@/features/battles/constants";
import type { EmbeddedBattleSummary } from "@/features/chat/types";
import Coin from "@/icons/coin.svg";
import { commafy } from "@/utils/commafy";

interface ChatEmbeddedBattleProps {
  url: string;
  summary: EmbeddedBattleSummary;
}

export const ChatEmbeddedBattle: React.FC<ChatEmbeddedBattleProps> = ({
  summary,
  url,
}) => {
  const mode = summary.gameMode;
  const joinCost = summary.joinCost ?? 0;
  const Icon = BattleModeIcons[mode as keyof typeof BattleModeIcons];
  const router = useRouter();

  return (
    <div className="pt-2">
      <div
        className="flex w-full cursor-pointer items-center justify-between rounded-lg border border-transparent bg-dark-1 px-4 py-3 transition-colors hover:border-light-4 hover:bg-light-5"
        onClick={(e) => {
          e.stopPropagation();
          router.push(url);
        }}
      >
        <div className="flex items-center gap-2 text-light-2">
          <Icon className={"size-4"} />
          <span className="text-sm font-semibold">
            <Trans id="chat.embedded.battle">Battle</Trans>
          </span>
        </div>
        <div className="flex items-center gap-1">
          <Coin className="size-3.5" />
          <span className="text-sm font-semibold text-light-1">
            {commafy(joinCost)}
          </span>
        </div>
      </div>
    </div>
  );
};
