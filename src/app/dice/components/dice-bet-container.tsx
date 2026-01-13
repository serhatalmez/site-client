import { Trans, Trans as TransMacro } from "@lingui/react/macro";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { useShallow } from "zustand/react/shallow";

import { BetInput } from "@/components/bet-input";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/features/app/store";
import Auto from "@/icons/auto.svg";
import Manual from "@/icons/manual.svg";
import MatchBetting from "@/icons/match-betting.svg";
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
      <div className="bg-themeC-3 flex w-full flex-nowrap gap-1.5 overflow-hidden rounded-[10px] p-0.5">
        <Button
          variant={selectedTab === "manual" ? "white" : "ghost"}
          onClick={() => setSelectedTab("manual")}
          className="h-10 w-full gap-1.5 rounded-lg text-xs font-semibold"
          size="xs"
        >
          <Manual className="size-4" />
          <span>
            <TransMacro id="sidebar.mines.tab.manual">Manual</TransMacro>
          </span>
        </Button>
        <Button
          variant={selectedTab === "auto" ? "white" : "ghost"}
          onClick={() => setSelectedTab("auto")}
          className="h-10 w-full gap-1.5 rounded-lg text-xs font-semibold"
          size="xs"
        >
          <Auto className="size-4" />
          <span>
            <TransMacro id="sidebar.mines.tab.auto">Auto</TransMacro>
          </span>
        </Button>
      </div>
      <div className="flex w-full flex-col gap-3">
        <p className="text-sm font-medium text-light-2">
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
      <div className="flex w-full flex-col gap-3">
        <p className="text-sm font-medium text-light-2">
          <Trans id="diceBetContainer.profitOnWin">Profit on Win</Trans>
        </p>

        <div className="bg-themeC-3 flex w-full items-center gap-2 rounded-lg px-4 py-3">
          <MatchBetting className="size-4" />
          <span className="text-green-5 text-sm font-semibold">
            {commafy(localBetAmount * multiplier)}
          </span>
        </div>
      </div>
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
        <Trans id="diceBetContainer.placeBet">Place Bet</Trans>
      </Button>
    </div>
  );
};

export { DiceBetContainer };

