import { Trans } from "@lingui/react/macro";
import { ChevronLeft, ChevronRight, Key } from "lucide-react";
import Image from "next/image";
import React, { useEffect, useRef, useState } from "react";

import { Button } from "@/components/ui/button";

import { cn } from "@/lib/utils";
import RakebackEmblem from "@/icons/rakeback_emblem.svg";
import VIPEmblem from "@/icons/vip_emblem.svg";
import Info from "@/icons/info_filled.svg";
import Coin from "@/icons/coin.svg";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";

interface RankCase {
  id: string;
  name: string;
  color: string;
  gradientColor: string; // Add gradient color property
  iconUrl: string;
  caseImageUrl: string;
  requirement: string;
  unlockXP: number;
  rakebackPercentage: number;
}

interface RakebackProps {
  handleInspectCase: (caseId: string) => void;
  handleOpenCase: (caseId: string) => void;
  userXP: number;
  rankKeysData?: Record<string, number>;
}

const Rakeback: React.FC<RakebackProps> = ({
  handleInspectCase,
  handleOpenCase,
  userXP,
  rankKeysData = {},
}) => {
  return (
    <div className="mb-8 flex w-full flex-col gap-4">
      <span className="text-sm text-light-3 font-medium">Rakeback</span>
      <div className="relative flex gap-4">
        <div className="p-6 bg-dark-1 flex w-full rounded-lg gap-6 items-center h-full">
          <RakebackEmblem className="size-[50px]" />
          <div className="flex flex-col justify-between self-stretch">
            <p className="text-white font-semibold text-lg inline-flex items-center gap-3">
              <Trans id="rewards.rakeback.rakeback">Instant Rakeback</Trans>
              <TooltipProvider delayDuration={0}>
                <Tooltip>
                  <TooltipContent side="top" className="max-w-xs">
                    <p className="text-xs text-light-2">
                      <Trans id="rewards.rakeback.vipTooltip">
                        VIP members receive an exclusive rakeback bonus on all
                        their bets, enhancing their overall rewards experience.
                      </Trans>
                    </p>
                  </TooltipContent>
                  <TooltipTrigger className="size-4">
                    <Info className="size-4 text-light-3" />
                  </TooltipTrigger>
                </Tooltip>
              </TooltipProvider>
            </p>
            <p className="text-sm text-light-4">
              <Trans id="rewards.rakeback.description">
                Earn commission from every bet you place.
              </Trans>
            </p>
          </div>
          <div
            className={
              "flex items-center rounded-lg bg-dark-2 px-4 py-3 text-sm font-medium text-light-4"
            }
          >
            <span>
              <Trans id="rewards.rakeback.available">Available Balance:</Trans>
            </span>
            <span className="ml-2 font-bold text-white inline-flex items-center gap-2 text-base">
              <Coin />
              {rankKeysData["rakeback"]?.toFixed(2) ?? "0.00"}
            </span>
          </div>
          <Button variant="green" className="flex-1">
            <Trans id="rewards.rakeback.claim">Claim</Trans>
          </Button>
        </div>
        <div className="p-6 bg-dark-1 flex rounded-lg items-center gap-6 whitespace-nowrap">
          <VIPEmblem className="size-[50px]" />
          <p className="text-white font-semibold text-lg inline-flex items-center gap-3">
            <Trans id="rewards.rakeback.vip">VIP Bonus</Trans>
            <TooltipProvider delayDuration={0}>
              <Tooltip>
                <TooltipContent side="top" className="max-w-xs">
                  <p className="text-xs text-light-2">
                    <Trans id="rewards.rakeback.vipTooltip">
                      VIP members receive an exclusive rakeback bonus on all
                      their bets, enhancing their overall rewards experience.
                    </Trans>
                  </p>
                </TooltipContent>
                <TooltipTrigger className="size-4">
                  <Info className="size-4 text-light-3" />
                </TooltipTrigger>
              </Tooltip>
            </TooltipProvider>
          </p>
          <Button variant="link" className="!px-4">
            <Trans id="rewards.rakeback.learn_more">Learn More</Trans>
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Rakeback;
