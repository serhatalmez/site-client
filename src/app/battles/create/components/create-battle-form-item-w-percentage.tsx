import { Trans } from "@lingui/react/macro";
import { ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";

import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { EBattlePlayerMode } from "@/features/battles/constants";
import Coin from "@/icons/coin.svg";
import { cn } from "@/lib/utils";
import { commafy } from "@/utils/commafy";
interface CreateBattleFormItemWPercentageProps {
  title: string | React.ReactNode;
  description: string | React.ReactNode;
  state: boolean;
  glowColor: string;
  textColor: string;
  Icon: React.ComponentType<{ className?: string }>;
  setState: () => void;
  currentPrice?: number;
  disabled?: boolean;
  percentage?: number;
  selectedVersus?: EBattlePlayerMode; // Adjust type as needed
  setPercentage: (value: number) => void;
  isFunded?: boolean;
  minPercentage: number; // Optional minimum percentage
  maxPercentage: number; // Optional maximum percentage
  discountData?: {
    isDiscounted: boolean;
    discountPercentage?: number;
  };
}
const CreateBattleFormItemWPercentage = ({
  title,
  description,
  state,
  glowColor,
  textColor,
  Icon,
  currentPrice = 0,
  setState,
  selectedVersus = EBattlePlayerMode.ONE_V_ONE,
  disabled = false,
  percentage = 0,
  setPercentage,
  isFunded = false,
  minPercentage, // Default minimum percentage
  maxPercentage, // Default maximum percentage
  discountData,
}: CreateBattleFormItemWPercentageProps) => {
  const [battleCost, setBattleCost] = useState(currentPrice);
  const [costForThem, setCostForThem] = useState(0);
  const [costForYou, setCostForYou] = useState(0);

  useEffect(() => {
    const playerModeToUserCount: Record<EBattlePlayerMode, number> = {
      [EBattlePlayerMode.ONE_V_ONE]: 2,
      [EBattlePlayerMode.ONE_V_ONE_V_ONE]: 3,
      [EBattlePlayerMode.ONE_V_ONE_V_ONE_V_ONE]: 4,
      [EBattlePlayerMode.TWO_V_TWO]: 4,
      [EBattlePlayerMode.THREE_V_THREE]: 6,
    };

    if (discountData?.isDiscounted) {
      const discountMultiplier = 1 - (discountData.discountPercentage || 0);
      const discountedPrice = Math.round(currentPrice * discountMultiplier);
      setBattleCost(discountedPrice);
    } else {
      setBattleCost(currentPrice);
    }

    if (selectedVersus) {
      const userCount = playerModeToUserCount[selectedVersus];
      const costForThem = battleCost
        ? Math.round(battleCost * (1 - percentage))
        : battleCost;
      const costForYou = battleCost * userCount * percentage;

      setCostForThem(costForThem);
      setCostForYou(costForYou);
    }
  }, [
    currentPrice,
    percentage,
    selectedVersus,
    costForThem,
    discountData,
    battleCost,
  ]);

  return (
    <div
      className={cn(
        "flex w-full h-full transition-all relative flex-col overflow-hidden duration-200 ease-out cursor-pointer rounded border border-dark-1 bg-dark-2 md:col-span-2 2xl:col-span-4 ",
        state && "bg-[#202430] border-[#202430]",
        !disabled && "hover:bg-[#202430] hover:border-[#202430]",
      )}
    >
      {disabled && (
        <div className="absolute left-0 top-0 z-50 flex size-full items-center justify-center rounded bg-dark-2/90 p-6 text-center text-sm font-medium text-light-2 backdrop-blur">
          {title}{" "}
          <Trans id="battle.item.percentage.create.mode_not_available">
            mode is not available.
          </Trans>
        </div>
      )}
      <div className="relative flex gap-6 overflow-hidden p-6">
        {state && (
          <div
            className={cn(
              "absolute -bottom-28 -left-12 size-28 blur-2xl transition-colors bg-transparent duration-1000 ease-out",
              glowColor,
            )}
          ></div>
        )}
        <div className="flex items-center">
          <Icon
            className={cn(
              "size-6 transition-colors duration-200 ease-out text-[#707689]",
              state && textColor,
            )}
          />
        </div>
        <div className="flex w-full items-center justify-between">
          <div className="flex flex-col gap-3">
            <div className="font-bold text-white">
              {title} <Trans id="battle.create.mode">Mode</Trans>
            </div>
            <div
              className={cn(
                "text-sm text-[#707689] transition-colors font-medium duration-200 ease-out",
              )}
            >
              {description}
            </div>
          </div>
          <Switch
            className={cn("h-6 w-11 transition-colors duration-200 ease-out")}
            checked={state}
            onCheckedChange={setState}
            disabled={disabled}
          />
        </div>
      </div>
      {state && (
        <div className="flex justify-between gap-12 rounded-b border border-dark-1 bg-dark-2 p-4 pl-8 max-md:flex-col max-md:p-6">
          <div className="flex gap-6 max-md:flex-col md:items-center">
            <div className="text-sm font-medium text-light-2">
              {title} <Trans id="battle.create.amount">Amount</Trans>
            </div>
            <div className="flex items-center gap-4">
              <Slider
                className="w-48 max-md:w-full"
                value={[percentage]}
                onValueChange={(value) => setPercentage(value[0])}
                min={minPercentage}
                max={maxPercentage}
                step={0.01}
                defaultValue={[0]}
                disabled={disabled}
              />
              <span className="text-sm font-semibold text-light-2">
                {percentage >= 0 && <>{(percentage * 100).toFixed(0)}%</>}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-6 rounded-lg bg-dark-4 px-6 py-4 max-md:flex-col">
            {isFunded ? (
              <>
                <div className="flex items-center gap-3 max-md:w-full max-md:justify-between">
                  <div className="text-xs font-medium text-light-3 max-md:w-full">
                    <Trans id="battle.create.cost_for_you">Cost for you</Trans>
                  </div>
                  <ChevronRight className="hidden size-[18px] min-w-[18px] text-light-4 max-md:block" />
                  <div className="flex items-center gap-1 max-md:w-full max-md:justify-end">
                    <Coin className="size-[14px] text-light-2" />
                    <div
                      className={cn(
                        "relative text-sm font-bold text-light-1",
                        discountData?.isDiscounted && "text-green-2",
                      )}
                    >
                      {commafy(costForYou)}
                      {discountData?.isDiscounted && (
                        <div className="absolute -right-4 -top-3.5 rotate-6 text-[10px] font-medium text-light-4 line-through">
                          {commafy(battleCost)}
                        </div>
                      )}
                    </div>
                  </div>
                </div>
                <ChevronRight className="size-[18px] text-light-4 max-md:hidden" />
                <div className="flex items-center gap-3 max-md:w-full max-md:justify-between">
                  <div className="text-xs font-medium text-light-3 max-md:w-full">
                    <Trans id="battle.create.cost_for_them">
                      Cost for them
                    </Trans>
                  </div>
                  <ChevronRight className="hidden size-[18px] min-w-[18px] text-light-4 max-md:block" />
                  <div className="flex items-center gap-1 max-md:w-full max-md:justify-end">
                    <Coin className="size-[14px] text-light-2" />
                    <div className="relative text-sm font-bold text-green-2">
                      {commafy(costForThem)}
                      <div className="absolute -right-4 -top-3.5 rotate-6 text-[10px] font-medium text-light-4 line-through">
                        {commafy(currentPrice)}
                      </div>
                    </div>
                  </div>
                </div>
              </>
            ) : (
              <div className="flex w-fit items-start gap-3 max-md:flex-col max-md:gap-1 max-md:text-left">
                <div className="text-sm font-medium text-light-2 max-md:leading-8">
                  <Trans id="battle.create.on_win_you_receive">
                    On win, you receive{" "}
                  </Trans>
                  <span className="font-semibold tabular-nums text-yellow-2">
                    {percentage >= 0 && (
                      <>{((1 - percentage) * 100).toFixed(0)}%</>
                    )}
                  </span>{" "}
                  <Trans id="battle.create.total_of_winnings">
                    total of winnings
                  </Trans>
                </div>
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default CreateBattleFormItemWPercentage;
