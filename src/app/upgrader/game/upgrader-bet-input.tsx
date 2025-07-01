import { BetInput } from "@/components/bet-input";

interface UpgraderBetInputProps {
  amount: number;
  setAmount: (amount: number) => void;
  maxBet: number;
  disabled?: boolean;
}

const UpgraderBetInput = ({
  amount,
  setAmount,
  maxBet,
  disabled = false,
}: UpgraderBetInputProps) => {
  return (
    <div className="flex flex-col gap-6 rounded-lg bg-dark-2 p-6">
      <div className="flex flex-col gap-2.5">
        <div className="text-sm font-medium text-light-4">Play Amount</div>
        <BetInput
          type="mines"
          maxAmount={maxBet}
          minAmount={0.01}
          betAmount={amount}
          onBetAmountChange={setAmount}
          buttonPressSound={true}
          inputClassName="w-full bg-dark-1 flex items-center justify-center rounded-lg"
          disabled={disabled}
        />
      </div>
    </div>
  );
};

export default UpgraderBetInput;
