import { Trans } from "@lingui/react/macro";
import { ChevronRight } from "lucide-react";
import { useEffect, useState } from "react";

import { Slider } from "@/components/ui/slider";
import { Switch } from "@/components/ui/switch";
import { BattlePlayerMode } from "@/features/battles/constants";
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
  selectedVersus?: BattlePlayerMode; // Adjust type as needed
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
  selectedVersus = BattlePlayerMode.ONE_V_ONE,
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
    const playerModeToUserCount: Record<BattlePlayerMode, number> = {
      [BattlePlayerMode.ONE_V_ONE]: 2,
      [BattlePlayerMode.ONE_V_ONE_V_ONE]: 3,
      [BattlePlayerMode.ONE_V_ONE_V_ONE_V_ONE]: 4,
      [BattlePlayerMode.TWO_V_TWO]: 4,
      [BattlePlayerMode.THREE_V_THREE]: 6,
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
        ? battleCost * (1 - percentage)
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
        "flex w-full h-full transition-all relative flex-col overflow-hidden duration-200 ease-out cursor-pointer rounded-lg bg-dark-2 md:col-span-2 2xl:col-span-4 ",
        state && "bg-dark-1",
        !disabled && "hover:bg-dark-1",
      )}
    >
      {disabled && (
        <div className="absolute left-0 top-0 z-50 flex size-full items-center justify-center rounded-lg bg-dark-2 p-4 text-center text-sm font-medium text-light-2 backdrop-blur">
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
          />
        )}
        <div className="flex items-center">
          <Icon
            className={cn(
              "size-6 transition-colors duration-200 ease-out text-light-4 mx-1",
              state && textColor,
            )}
          />
        </div>
        <div className="flex w-full items-center justify-between">
          <div className="flex flex-col gap-2">
            <div className="font-bold text-white">
              {title} <Trans id="battle.create.mode">Mode</Trans>
            </div>
            <div
              className={cn(
                "text-xs text-light-4 transition-colors font-medium duration-200 ease-out",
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
        <div className="flex justify-between gap-12 rounded-b-lg bg-dark-2 p-4 pl-8 max-md:flex-col">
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
          <div className="flex items-center gap-6 rounded-lg bg-dark-1 px-6 py-4 max-md:flex-col">
            {isFunded ? (
              <>
                <span className="flex items-center gap-3 max-md:w-full max-md:justify-between">
                  <span className="text-xs font-medium text-light-3 max-md:w-full">
                    <Trans id="battle.create.cost_for_you">Cost for you</Trans>
                  </span>
                  <ChevronRight className="hidden size-[18px] min-w-[18px] text-light-4 max-md:block" />
                  <span className="flex items-center gap-1 max-md:w-full max-md:justify-end">
                    <Coin className="size-[14px] text-light-2" />
                    <span
                      className={cn(
                        "relative text-sm font-bold text-light-1",
                        discountData?.isDiscounted && "text-green-2",
                      )}
                    >
                      {commafy(costForYou)}
                      {discountData?.isDiscounted && (
                        <span className="absolute -right-4 -top-3.5 rotate-6 text-[10px] font-medium text-light-4 line-through">
                          {commafy(battleCost)}
                        </span>
                      )}
                    </span>
                  </span>
                </span>
                <ChevronRight className="size-[18px] text-light-4 max-md:hidden" />
                <span className="flex items-center gap-3 max-md:w-full max-md:justify-between">
                  <span className="text-xs font-medium text-light-3 max-md:w-full">
                    <Trans id="battle.create.cost_for_them">
                      Cost for them
                    </Trans>
                  </span>
                  <ChevronRight className="hidden size-[18px] min-w-[18px] text-light-4 max-md:block" />
                  <span className="flex items-center gap-1 max-md:w-full max-md:justify-end">
                    <Coin className="size-[14px] text-light-2" />
                    <span className="relative text-sm font-bold text-green-2">
                      {commafy(costForThem)}
                      <span className="absolute -right-4 -top-3.5 rotate-6 text-[10px] font-medium text-light-4 line-through">
                        {commafy(battleCost)}
                      </span>
                    </span>
                  </span>
                </span>
              </>
            ) : (
              <span className="flex w-fit items-start gap-3 max-md:flex-col max-md:gap-1 max-md:text-left">
                <span className="text-sm font-medium text-light-3 max-md:leading-8">
                  <Trans id="battle.create.on_win_you_receive">
                    On win, you receive{" "}
                  </Trans>
                  <span className="font-semibold tabular-nums text-primary">
                    {percentage >= 0 && (
                      <>{((1 - percentage) * 100).toFixed(0)}%</>
                    )}
                  </span>{" "}
                  <Trans id="battle.create.total_of_winnings">
                    total of winnings
                  </Trans>
                </span>
              </span>
            )}
          </div>
        </div>
      )}
    </div>
  );
};

export default CreateBattleFormItemWPercentage;
