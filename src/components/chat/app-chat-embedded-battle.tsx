"use client";

import { Trans } from "@lingui/react/macro";
import { useRouter } from "next/navigation";
import React from "react";

import { Icons } from "@/constants/icons";
import { BattleModeIcons } from "@/features/battles/constants";
import type { ChatEmbeddedBattleProps } from "@/features/chat/types";
import { commafy } from "@/utils/commafy";

export const ChatEmbeddedBattle: React.FC<ChatEmbeddedBattleProps> = ({
  summary,
  message,
  url,
}) => {
  const mode = summary.gameMode;
  const joinCost = summary.joinCost ?? 0;
  const Icon = BattleModeIcons[mode as keyof typeof BattleModeIcons];
  const router = useRouter();

  return (
    <div
      className={`w-full text-left text-sm font-medium leading-6 text-light-3`}
    >
      {message && <div>{message}</div>}
      <div
        className="mt-2 flex w-full cursor-pointer items-center justify-between rounded bg-dark-1 px-4 py-3"
        onClick={() => router.push(url)}
      >
        <div className="flex items-center gap-2">
          <Icon className={"size-3.5"} />
          <span className="text-sm font-semibold text-light-2">
            <Trans id="chat.embedded.battle">Battle</Trans>
          </span>
        </div>
        <div className="flex items-center gap-2">
          <Icons.Coin className="size-4" />
          <span className="text-sm font-semibold text-light-1">
            {commafy(joinCost)}
          </span>
        </div>
      </div>
    </div>
  );
};
