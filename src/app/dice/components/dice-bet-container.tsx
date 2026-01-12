import { BetInput } from "@/components/bet-input";
import { Button } from "@/components/ui/button";
import { useAppStore } from "@/features/app/store";
import { placeDiceBet } from "@/features/dice/domains";
import { DiceInterface } from "@/features/dice/types";
import { GameType } from "@/features/site/types";
import Auto from "@/icons/auto.svg";
import Manual from "@/icons/manual.svg";
import MatchBetting from "@/icons/match-betting.svg";
import { commafy } from "@/utils/commafy";
import { trackBet } from "@/utils/google";
import { Trans, Trans as TransMacro } from "@lingui/react/macro";
import { useMutation } from "@tanstack/react-query";
import { useState } from "react";
import { useShallow } from "zustand/react/shallow";

const DiceBetContainer = ({
  onPlaceBet = () => {},
  inputDisabled = false,
  placeBetDisabled = false,
  localBetAmount,
  setLocalBetAmount,
  percentage = 50,
}: {
  onPlaceBet: (data: DiceInterface) => void;
  inputDisabled: boolean;
  placeBetDisabled: boolean;
  localBetAmount: number;
  setLocalBetAmount: (amount: number) => void;
  percentage: number;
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

  const { mutate: placeBet, isPending: isPlaceBetLoading } = useMutation({
    mutationFn: placeDiceBet,
    onSuccess(res) {
      if (res?.success && res.data) {
        onPlaceBet(res.data);

        trackBet(
          res.data.transactionId,
          houseEdge.DICE,
          GameType.DICE,
          res.data.amount,
        );
      }
    },
  });

  return (
    <div className="flex flex-col max-w-[347px] min-w-[347px] w-full p-4 gap-6">
      <div className="flex w-full flex-nowrap gap-1.5 overflow-hidden rounded-[10px] bg-themeC-3 p-0.5">
        <Button
          variant={selectedTab === "manual" ? "white" : "ghost"}
          onClick={() => setSelectedTab("manual")}
          className="h-10 w-full gap-1.5 rounded-lg font-semibold text-xs"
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

        <div className="rounded-lg w-full flex items-center gap-2 px-4 py-3 bg-themeC-3">
          <MatchBetting className="size-4" />
          <span className="text-green-5 font-semibold text-sm">{commafy(250.85)}</span>
        </div>
      </div>
      <Button
        variant={"green"}
        className={"w-full rounded-lg !bg-green-5"}
        loading={isPlaceBetLoading}
        onClick={() => placeBet({ amount: localBetAmount, percentage })}
        disabled={
          placeBetDisabled ||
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

