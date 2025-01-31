"use client";
import Image from "next/image";
import React, { use } from "react";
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
import type { RowCount } from "@/features/plinko/types";
import { useAppStore } from "@/features/app/store";
import { EPlinkoMode, multipliers } from "@/features/plinko/constants";
import { settings } from "@/utils/settings";
import { usePlinkoStore } from "@/features/plinko/store";

const Bets = ({ placeBet }: { placeBet: () => void }) => {
  // const { socialBalls, setSocialBalls } = usePlinkoContext();
  const { socialBalls } = usePlinkoStore();
  const { serverInfo } = useAppStore();
  const { isSiteLoading } = useAppStore(
    useShallow((state) => ({ isSiteLoading: state.isSiteLoading })),
  );

  // const { betAmount, setBetAmount, rows, setRows, mode, setMode } =
  //   usePlinkoContext();
  const { betAmount, rows, mode } = usePlinkoStore();

  const setBetAmount = (amount: number) => {
    usePlinkoStore.setState({ betAmount: amount });
  };

  const setMode = (mode: EPlinkoMode) => {
    usePlinkoStore.setState({ mode });
  };

  const setRows = (rows: RowCount) => {
    usePlinkoStore.setState({ rows });
  };

  const setSocialBalls = (socialBalls: boolean) => {
    usePlinkoStore.setState({ socialBalls });
  };

  return (
    <>
      <div className="flex-col hidden w-full gap-4 px-3 py-6 border rounded-xl border-gray-secondary bg-dark-secondary md:flex">
        <div className="relative flex items-center gap-5 size-full max-md:grid max-md:grid-cols-2 max-sm:grid-cols-1">
          <div className="relative flex items-end w-1/3 gap-1 h-3/4 max-md:h-max max-md:w-full">
            <div className="absolute left-0 text-xs text-white -top-5">
              Difficulty
            </div>
            {Object.values(EPlinkoMode).map((m) => (
              <Button
                key={m}
                onClick={() => {
                  setMode(m);
                  setBetAmount(0);
                }}
                size={"md"}
                className={twMerge(
                  "border border-gray-b text-white max-md:w-full",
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
          <div className="absolute flex items-center justify-end w-full -right-5 bottom-8"></div>
          <div className="relative w-48">
            {settings.eventMode === "xmas" && (
              <Image
                src="https://cdn.csgold.bet/assets/v2/xmas/snow_spike.webp"
                alt="snow"
                width={70}
                height={50}
                className="absolute z-50 -translate-x-1/2 pointer-events-none -left-14 -top-12"
              />
            )}
            <div className="relative">
              <div className="absolute left-0 flex gap-2 text-xs text-white -top-5">
                <span>Rows</span>
              </div>
              <Select
                onValueChange={(value) => {
                  setRows(parseInt(value) as RowCount);
                  setBetAmount(0);
                }}
                value={rows.toString()}
              >
                <SelectTrigger>
                  <SelectValue placeholder="Sort Order" />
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
          </div>
          <div className="relative">
            {settings.eventMode === "xmas" && (
              <Image
                src="https://cdn.csgold.bet/assets/v2/xmas/snow-center.webp"
                alt="snow"
                width={140}
                height={17}
                className="absolute z-50 -translate-x-1/2 pointer-events-none -top-2 left-1/2"
              />
            )}
            <div className="border rounded-lg border-gray-b bg-gray-secondary">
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
            </div>
          </div>
          <div className="relative flex items-center justify-center w-1/4 h-3/4 max-md:w-full">
            <div className="relative w-2/5 max-md:w-full">
              <div className="absolute flex gap-2 text-xs text-white -top-5">
                <span>Social Balls</span>
              </div>
              <Switch
                checked={socialBalls}
                onCheckedChange={() => setSocialBalls(!socialBalls)}
              />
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

      <div className="flex flex-col w-full gap-4 p-2 border rounded-xl border-gray-secondary bg-dark-secondary md:hidden">
        <div className="flex items-center w-full">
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
        <div className="flex items-center w-full">
          <Button
            onClick={placeBet}
            variant={isSiteLoading ? "skeleton" : "default"}
            className="w-full"
            disabled={!betAmount || betAmount <= 0}
          >
            Drop
          </Button>
        </div>
        <div className="relative flex items-center w-full mt-3">
          <div className="absolute left-0 text-xs font-medium -top-5 text-foreground">
            Difficulty
          </div>
          {Object.values(EPlinkoMode).map((m) => (
            <Button
              key={m}
              onClick={() => {
                setMode(m);
                setBetAmount(0);
              }}
              size={"md"}
              className={twMerge(
                "border border-gray-b text-white max-md:w-full",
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
        <div className="relative flex items-center w-full gap-2 mt-3">
          <div className="absolute left-0 text-xs font-medium -top-5 text-foreground">
            Rows
          </div>
          <Select
            onValueChange={(value) => {
              setRows(parseInt(value) as RowCount);
              setBetAmount(0);
            }}
            value={rows.toString()}
          >
            <SelectTrigger>
              <SelectValue placeholder="Sort Order" />
            </SelectTrigger>
            <SelectContent>
              {[8, 10, 12, 14, 16].map((row) => (
                <SelectItem key={row} value={row.toString()}>
                  {row}
                </SelectItem>
              ))}
            </SelectContent>
          </Select>
          <div className="relative w-2/5 max-md:w-full">
            <div className="absolute flex gap-2 text-xs font-medium -top-5 text-foreground">
              <span>Social Balls</span>
            </div>
            <Switch
              checked={socialBalls}
              onCheckedChange={() => setSocialBalls(!socialBalls)}
            />
          </div>
        </div>
      </div>
    </>
  );
};

export { Bets };
