import { BetInput } from "@/components/bet-input";
import { Button } from "@/components/ui/button";
import { SOUND_KEYS } from "@/features/app/constants/sounds";
import { MinesInterface, RoundStateInterface } from "@/features/mines/types";
import { soundManager } from "@/features/sound/sound-manager";
import { cn } from "@/lib/utils";
import { Trans } from "@lingui/react/macro";
import MinesAmountInput from "./mines-amount-input";

interface MinesManualBetContainerProps {
  data: {
    localBetAmount: number;
    setLocalBetAmount: (amount: number) => void;
    maxBet: number;
    minBet: number;
    isActiveGame: boolean;
    minesAmount: number;
    setMinesAmount: (amount: number) => void;
    round: RoundStateInterface;
    onPlaceBet: (data: MinesInterface) => void;
    onCashout: (data: MinesInterface) => void;
    isCashoutLoading: boolean;
    isPlaceBetLoading: boolean;
    handlePlay: () => void;
  };
}

const MinesManualBetContainer = ({
  data: {
    localBetAmount,
    setLocalBetAmount,
    maxBet,
    minBet,
    isActiveGame,
    minesAmount,
    setMinesAmount,
    round,
    onPlaceBet,
    onCashout,
    isCashoutLoading,
    isPlaceBetLoading,
    handlePlay,
  },
}: MinesManualBetContainerProps) => {
  function handleSetMinesAmount(amount: number) {
    soundManager.play(SOUND_KEYS.MINES_TILE_HOVER);
    setMinesAmount(amount);
  }

  return (
    <div className="flex flex-col gap-6 h-full">
      <div className="flex w-full flex-col gap-3">
        <p className="text-xs font-semibold text-light-2">
          <Trans id="minesBetContainer.playAmount">Bet Amount</Trans>
        </p>

        <BetInput
          betAmount={localBetAmount}
          onBetAmountChange={setLocalBetAmount}
          variant="seperated"
          inputVariant="tertiary"
          maxAmount={maxBet}
          minAmount={minBet}
          disabled={isActiveGame}
        />
      </div>
      <div className="flex w-full flex-col gap-3">
        <p className="text-xs font-semibold text-light-2">
          <Trans id="mines.number_of_mines">Number of Mines</Trans>
        </p>
        <MinesAmountInput
          amount={minesAmount}
          updateAmount={handleSetMinesAmount}
          disabled={isActiveGame}
        />
      </div>

      <Button
        needsAuth
        variant={isActiveGame ? "green" : "white"}
        className={cn("w-full rounded-lg !bg-green-5")}
        loading={isCashoutLoading || isPlaceBetLoading}
        onClick={handlePlay}
        disabled={
          isActiveGame
            ? isCashoutLoading || !round.betAmount || !round.currentMultiplier
            : isPlaceBetLoading ||
              !localBetAmount ||
              localBetAmount < minBet ||
              localBetAmount > maxBet ||
              !minesAmount
        }
      >
        {isActiveGame ? (
          <Trans id="minesBetContainer.cashout">Cashout</Trans>
        ) : (
          <Trans id="minesBetContainer.placeBet">Place Bet</Trans>
        )}
      </Button>
      <div
        className={cn(
          "flex w-full flex-col gap-3 h-0 overflow-hidden -my-3",
          isActiveGame && "h-auto my-0",
        )}
      >
        <p className="text-xs font-semibold text-light-2">
          {/* <Trans id="minesBetContainer.playAmount">Bet Amount</Trans> */}
          Total Profit ({round.currentMultiplier.toFixed(2)}x)
        </p>

        <BetInput
          betAmount={
            (
              round.betAmount * round.currentMultiplier || round.betAmount
            ).toFixed(2) as unknown as number
          }
          onBetAmountChange={() => {}}
          variant="no-buttons"
          inputVariant="tertiary"
          inputClassName="!text-opacity-100 font-bold text-green-1"
          disabled={true}
        />
      </div>
    </div>
  );
};

export default MinesManualBetContainer;
