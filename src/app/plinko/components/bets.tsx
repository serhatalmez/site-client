"use client";
import Image from "next/image";
import React from "react";
import { twMerge } from "tailwind-merge";
import { useShallow } from "zustand/react/shallow";

import { BetInput } from "@/components/bet-input";
import { Button } from "@/components/ui/button";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import { usePlinkoContext } from "@/contexts/PlinkoContext/PlinkoContext";
import type { RowCount } from "@/contexts/PlinkoContext/types";
import { useAppStore } from "@/features/app/store";
import { EPlinkoMode, multipliers } from "@/features/plinko/constants";
import { settings } from "@/utils/settings";

const Bets = ({ placeBet }: { placeBet: () => void }) => {
  const { socialBalls, setSocialBalls } = usePlinkoContext();
  const { betAmount, setBetAmount, rows, setRows, mode, setMode } =
    usePlinkoContext();
  const { serverInfo } = useAppStore();
  const { isSiteLoading } = useAppStore(
    useShallow((state) => ({ isSiteLoading: state.isSiteLoading })),
  );

  return (
    <>
      <div className="hidden w-full flex-col gap-4 rounded bg-dark-secondary px-4 py-6 shadow-dark-secondary-box md:flex">
        <div className="flex items-center justify-between gap-4">
          <div className="flex flex-1 flex-col items-center">
            <div className="mb-1 text-[10px] text-white">Difficulty</div>
            <div className="flex w-full justify-center gap-2">
              {Object.values(EPlinkoMode).map((m) => (
                <Button
                  key={m}
                  onClick={() => {
                    setMode(m);
                    setBetAmount(0);
                  }}
                  size={"sm"}
                  className={twMerge(
                    "border border-gray-b text-white w-full",
                    mode !== m && "bg-dark-secondary",
                  )}
                  variant={
                    isSiteLoading
                      ? "skeleton"
                      : mode === m
                        ? "secondary"
                        : "outline"
                  }
                >
                  {m.charAt(0) + m.slice(1).toLowerCase()}
                </Button>
              ))}
            </div>
          </div>

          <div className="flex w-24 flex-none flex-col items-center">
            <div className="mb-1 text-xs text-white">Rows</div>
            <Select
              onValueChange={(value) => {
                setRows(parseInt(value) as RowCount);
                setBetAmount(0);
              }}
              value={rows.toString()}
            >
              <SelectTrigger className="w-full">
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
          <div className="flex flex-none flex-col items-center">
            <div className="mb-1 text-xs text-white">Social Balls</div>
            <div className="scale-90">
              <Switch
                checked={socialBalls}
                onCheckedChange={() => setSocialBalls((prev) => !prev)}
              />
            </div>
          </div>
          <div className="flex-2 flex flex-col items-center">
            <div className="mb-1 text-xs text-white">Bet Amount</div>
            <div className="relative w-full rounded border border-gray-b bg-gray-secondary">
              <BetInput
                betAmount={betAmount}
                onBetAmountChange={setBetAmount}
                type="inside_label"
                inputClassName="w-full"
                maxAmount={
                  serverInfo
                    ? serverInfo.maxBet.PLINKO[
                        mode.toUpperCase() as EPlinkoMode
                      ][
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
        </div>

        <div className="w-full px-1">
          <Button
            onClick={placeBet}
            variant={isSiteLoading ? "skeleton" : "default"}
            className="w-full"
            disabled={!betAmount || betAmount <= 0}
          >
            Drop
          </Button>
        </div>
      </div>

      <div className="flex w-full flex-col gap-4 rounded bg-dark-secondary p-2 shadow-dark-secondary-box md:hidden">
        <div className="flex w-full items-center">
          <BetInput
            betAmount={betAmount}
            onBetAmountChange={setBetAmount}
            type="inside_label"
            inputClassName="w-full"
            className="p-2 pl-0 pr-1.5"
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
        </div>
        <div className="flex w-full items-center">
          <Button
            onClick={placeBet}
            variant={isSiteLoading ? "skeleton" : "default"}
            className="w-full"
            disabled={!betAmount || betAmount <= 0}
          >
            Drop
          </Button>
        </div>
        <div className="relative mt-3 flex w-full flex-col gap-3">
          <div className="flex w-full flex-col">
            <div className="mb-1 text-xs font-medium text-foreground">
              Difficulty
            </div>
            <div className="flex w-full gap-2">
              {Object.values(EPlinkoMode).map((m) => (
                <Button
                  key={m}
                  onClick={() => {
                    setMode(m);
                    setBetAmount(0);
                  }}
                  size={"sm"}
                  className={twMerge(
                    "border border-gray-b text-white w-full",
                    mode !== m && "bg-dark-secondary",
                  )}
                  variant={
                    isSiteLoading
                      ? "skeleton"
                      : mode === m
                        ? "secondary"
                        : "outline"
                  }
                >
                  {m.charAt(0) + m.slice(1).toLowerCase()}
                </Button>
              ))}
            </div>
          </div>
          <div className="flex w-full items-center gap-2">
            <div className="flex w-24 flex-none flex-col items-center">
              <div className="mb-1 text-xs font-medium text-foreground">
                Rows
              </div>
              <Select
                onValueChange={(value) => {
                  setRows(parseInt(value) as RowCount);
                  setBetAmount(0);
                }}
                value={rows.toString()}
              >
                <SelectTrigger className="w-full">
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
            <div className="flex flex-1 flex-col items-center">
              <div className="mb-1 text-xs font-medium text-foreground">
                Social Balls
              </div>
              <div className="scale-90">
                <Switch
                  checked={socialBalls}
                  onCheckedChange={() => setSocialBalls((prev) => !prev)}
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
};

export { Bets };
