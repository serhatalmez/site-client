import { Trans, Trans as TransMacro } from "@lingui/react/macro";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { BetInput } from "@/components/bet-input";
import { Tabs } from "@/components/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAppStore } from "@/features/app/store";
import { DiceAutobetDefaultSettings } from "@/features/dice/const";
import { DiceAutobetSettings } from "@/features/dice/types";
import Auto from "@/icons/auto.svg";
import Manual from "@/icons/manual.svg";
import MatchBetting from "@/icons/match-betting.svg";
import Percentage from "@/icons/percentage.svg";
import { commafy } from "@/utils/commafy";

const DiceBetContainer = ({
  inputDisabled = false,
  localBetAmount,
  setLocalBetAmount,
  percentage = 50,
  multiplier,
  placeBet,
  isPlaceBetLoading,
}: {
  inputDisabled: boolean;
  localBetAmount: number;
  setLocalBetAmount: (amount: number) => void;
  percentage: number;
  multiplier: number;
  placeBet: () => void;
  isPlaceBetLoading: boolean;
}) => {
  const [selectedTab, setSelectedTab] = useState<"manual" | "auto">("manual");
  const [autoBetSettings, setAutoBetSettings] = useState<DiceAutobetSettings>(
    DiceAutobetDefaultSettings,
  );
  const { serverInfo, houseEdge } = useAppStore(
    useShallow((state) => ({
      serverInfo: state.serverInfo,
      me: state.me,
      houseEdge: state.houseEdge,
    })),
  );

  const maxBet = serverInfo?.maxBet.DICE || 1000;
  const minBet = 0.1;

  return (
    <div className="flex w-full min-w-[347px] max-w-[347px] flex-col gap-6 p-6">
      <Tabs
        tabs={[
          {
            name: <TransMacro id="sidebar.mines.tab.manual">Manual</TransMacro>,
            icon: Manual,
          },
          {
            name: <TransMacro id="sidebar.mines.tab.auto">Auto</TransMacro>,
            icon: Auto,
          },
        ]}
        disabled={inputDisabled}
        currentIndex={selectedTab === "manual" ? 0 : 1}
        onTabChange={(index: number) => {
          setSelectedTab(index === 0 ? "manual" : "auto");
        }}
        showContent={false}
      />
      <div className="flex w-full flex-col gap-3">
        <p className="text-xs font-semibold text-light-2">
          <Trans id="diceBetContainer.playAmount">Bet Amount</Trans>
        </p>

        <BetInput
          betAmount={localBetAmount}
          onBetAmountChange={setLocalBetAmount}
          variant="seperated"
          maxAmount={maxBet}
          minAmount={minBet}
          inputClassName="w-full flex items-center justify-center py-1.5 md:py-3"
          disabled={inputDisabled}
        />
      </div>
      {selectedTab === "auto" && (
        <>
          <div className="flex w-full flex-col gap-3">
            <p className="text-xs font-semibold text-light-2">
              <Trans id="diceBetContainer.onWin">On Win</Trans>
            </p>

            <div className="bg-dark-1 flex w-full items-center justify-between gap-1 rounded-lg p-0.5">
              <Tabs
                tabs={[
                  {
                    name: (
                      <TransMacro id="diceBetContainer.reset">Reset</TransMacro>
                    ),
                  },
                  {
                    name: (
                      <TransMacro id="diceBetContainer.increase">
                        Increase
                      </TransMacro>
                    ),
                  },
                ]}
                containerClassName="w-full"
                tabsClassName="h-fit"
                buttonClassName="h-9 !py-0 !px-3 !flex-grow-[unset]"
                currentIndex={autoBetSettings.onWin.type === "reset" ? 0 : 1}
                onTabChange={(index: number) => {
                  setAutoBetSettings((prev) => ({
                    ...prev,
                    onWin: {
                      ...prev.onWin,
                      action: index === 0 ? "reset" : "increase",
                    },
                  }));
                }}
                showContent={false}
              />
              <div className="flex items-center h-full justify-center gap-2 w-full pr-0.5">
                <Input
                  icon={<Percentage className="size-3" />}
                  type="number"
                  value={autoBetSettings.onWin.increaseBy}
                  onChange={(e) => {
                    const value = Math.max(0, Number(e.target.value));
                    setAutoBetSettings((prev) => ({
                      ...prev,
                      onWin: {
                        ...prev.onWin,
                        amount: value,
                      },
                    }));
                  }}
                  className="w-full bg-dark-6  !p-0 text-center"
                  disabled={inputDisabled}
                />
              </div>
            </div>
          </div>
          <div className="flex w-full flex-col gap-3">
            <p className="text-xs font-semibold text-light-2">
              <Trans id="diceBetContainer.onLose">On Lose</Trans>
            </p>

            <div className="bg-dark-1 flex w-full items-center justify-between gap-1 rounded-lg p-0.5">
              <Tabs
                tabs={[
                  {
                    name: (
                      <TransMacro id="diceBetContainer.reset">Reset</TransMacro>
                    ),
                  },
                  {
                    name: (
                      <TransMacro id="diceBetContainer.increase">
                        Increase
                      </TransMacro>
                    ),
                  },
                ]}
                containerClassName="w-full"
                tabsClassName="h-fit"
                buttonClassName="h-9 !py-0 !px-3 !flex-grow-[unset]"
                currentIndex={autoBetSettings.onWin.type === "reset" ? 0 : 1}
                onTabChange={(index: number) => {
                  setAutoBetSettings((prev) => ({
                    ...prev,
                    onWin: {
                      ...prev.onWin,
                      action: index === 0 ? "reset" : "increase",
                    },
                  }));
                }}
                showContent={false}
              />
              <div className="flex items-center h-full justify-center gap-2 w-full pr-0.5">
                <Input
                  icon={<Percentage className="size-3" />}
                  type="number"
                  value={autoBetSettings.onWin.increaseBy}
                  onChange={(e) => {
                    const value = Math.max(0, Number(e.target.value));
                    setAutoBetSettings((prev) => ({
                      ...prev,
                      onWin: {
                        ...prev.onWin,
                        amount: value,
                      },
                    }));
                  }}
                  className="w-full bg-dark-6  !p-0 text-center"
                  disabled={inputDisabled}
                />
              </div>
            </div>
          </div>
        </>
      )}

      {selectedTab === "manual" && (
        <div className="flex w-full flex-col gap-3">
          <p className="text-xs font-semibold text-light-2">
            <Trans id="diceBetContainer.profitOnWin">Profit on Win</Trans>
          </p>

          <div className="bg-dark-1 flex w-full items-center gap-2 rounded-lg px-4 py-3">
            <MatchBetting className="size-4" />
            <span className="text-green-5 text-sm font-semibold">
              {commafy(localBetAmount * multiplier)}
            </span>
          </div>
        </div>
      )}
      <Button
        variant={"green"}
        className={"!bg-green-5 w-full rounded-lg"}
        loading={isPlaceBetLoading}
        onClick={placeBet}
        disabled={
          inputDisabled ||
          isPlaceBetLoading ||
          localBetAmount < minBet ||
          localBetAmount > maxBet
        }
      >
        {selectedTab === "auto" ? (
          <Trans id="diceBetContainer.startAutobet">Start Autobet</Trans>
        ) : (
          <Trans id="diceBetContainer.placeBet">Place Bet</Trans>
        )}
      </Button>
    </div>
  );
};

export { DiceBetContainer };

