"use client";
import Image from "next/image";
import React from "react";

import { BetInput } from "@/components/bet-input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import type { RowCount } from "@/contexts/PlinkoContext/types";
import { useAppStore } from "@/features/app/store";
import type { EPlinkoMode } from "@/features/plinko/constants";
import { multipliers } from "@/features/plinko/constants";
import { placeBet as placePlinkoBet } from "@/features/plinko/domain";
import type { IBetResponse } from "@/features/plinko/types";
import { GameType } from "@/features/site/types";
import { trackBet } from "@/utils/google";
import { settings } from "@/utils/settings";

const Bets = ({
  rows,
  setRows,
  mode,
  setMode,
  setSocialBalls,
  socialBalls,
  setBet,
}: {
  rows: RowCount;
  setRows: React.Dispatch<React.SetStateAction<RowCount>>;
  mode: EPlinkoMode;
  setMode: (mode: EPlinkoMode) => void;
  setSocialBalls: React.Dispatch<React.SetStateAction<boolean>>;
  socialBalls: boolean;
  setBet: React.Dispatch<React.SetStateAction<IBetResponse | null>>;
}) => {
  const { serverInfo, houseEdge } = useAppStore();

  const [betAmount, setBetAmount] = React.useState(0);

  const placeBet = async () => {
    const response = await placePlinkoBet(betAmount, rows, mode);

    trackBet(
      response.data.transactionId,
      houseEdge.PLINKO,
      GameType.PLINKO,
      betAmount,
    );

    if (response.success) {
      setBet(response.data);
      return response.data;
    }

    return {} as IBetResponse;
  };

  return (
    <div className="flex min-h-full flex-col gap-3 rounded bg-dark-secondary p-4 lg:w-1/3">
      <div className="flex w-full flex-col items-center justify-between gap-3">
        <div className="flex w-full flex-col gap-2">
          <Label>Bet Amount</Label>
          <div className="relative w-full rounded border border-gray-b bg-gray-secondary">
            <BetInput
              betAmount={betAmount}
              onBetAmountChange={setBetAmount}
              type="no-label"
              inputClassName="w-full"
              maxAmount={
                serverInfo
                  ? serverInfo.maxBet.PLINKO[mode.toUpperCase() as EPlinkoMode][
                      String(
                        rows,
                      ) as keyof (typeof serverInfo.maxBet.PLINKO)[EPlinkoMode]
                    ] || 3000 / multipliers[mode][rows][0]
                  : 3000 / multipliers[mode][rows][0]
              }
              disableExtraButtons
            />
            {settings.eventMode === "xmas" && (
              <Image
                src="https://cdn.csgold.bet/assets/v2/xmas/snow-center.webp"
                alt="snow"
                width={140}
                height={17}
                className="pointer-events-none absolute -top-2 left-1/2 z-50 -translate-x-1/2"
              />
            )}
          </div>
        </div>

        <div className="flex w-full flex-col gap-2">
          <Label>Difficulty</Label>
          <Select
            onValueChange={(value) => {
              setMode(value as EPlinkoMode);
              setBetAmount(0);
            }}
            value={mode}
          >
            <SelectTrigger size="sm">
              <SelectValue placeholder="Difficulty" />
            </SelectTrigger>

            <SelectContent>
              {Object.keys(multipliers).map((mode) => (
                <SelectItem key={mode} value={mode}>
                  {mode.charAt(0) + mode.slice(1).toLowerCase()}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex w-full flex-col gap-2">
          <Label>Rows</Label>
          <Select
            onValueChange={(value) => {
              setRows(parseInt(value) as RowCount);
              setBetAmount(0);
            }}
            value={rows.toString()}
          >
            <SelectTrigger size="sm">
              <SelectValue placeholder="Rows" />
            </SelectTrigger>
            <SelectContent>
              {[8, 10, 12, 14, 16].map((row) => (
                <SelectItem key={row} value={row.toString()}>
                  {row}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
        </div>

        <div className="flex w-full flex-col gap-2">
          <Label>Social Balls</Label>
          <Select
            onValueChange={(value) => {
              setSocialBalls(value === "true");
            }}
            value={socialBalls.toString()}
          >
            <SelectTrigger size="sm">
              <SelectValue placeholder="Social Balls" />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="true">Active</SelectItem>
              <SelectItem value="false">Inactive</SelectItem>
            </SelectContent>
          </Select>
        </div>
      </div>

      <div className="w-full">
        <Button
          onClick={placeBet}
          className="w-full"
          disabled={!betAmount || betAmount <= 0}
          requiresAuth
        >
          Drop
        </Button>
      </div>
    </div>
  );
};

export { Bets };
