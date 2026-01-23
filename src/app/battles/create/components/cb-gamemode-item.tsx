import { Trans } from "@lingui/react";
import { useMemo } from "react";
import { twMerge } from "tailwind-merge";

import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import type { BattleGamemodeForm } from "@/features/battles/constants";
import { BattleMode, BattlePlayerMode } from "@/features/battles/constants";
import InfoFilled from "@/icons/info_filled.svg";

interface CreateBattleGamemodeItemProps {
  itemType: BattleGamemodeForm;
  itemTitleId: string;
  itemTitleDefault: string;
  itemGamemode: BattleMode | string;
  itemDescriptionId: string;
  itemDescriptionDefault: string;
  itemIcon: React.FC<React.SVGProps<SVGSVGElement>>;
  selectedMode: BattleMode;
  selectedVersus: BattlePlayerMode;
  isCrazy?: boolean;
  data: {
    label: string;
    value: string;
  }[];
  onSelect: (value: string, playerMode: BattlePlayerMode) => void;
}

const BorderColorsForTitleType = {
  Normal: "border-yellow-2",
  Group: "border-[#71E42A]",
  Team: "border-[#FF4D4D]",
};

const IconColorsForTitleType = {
  Normal: "text-yellow-2",
  Group: "text-[#71E42A]",
  Team: "text-[#FF4D4D]",
};

const GradientColorForTitleType = {
  Normal: "#2D291A",
  Group: "#1A2D1A",
  Team: "#2D1A1A",
};

const CreateBattleGamemodeItem: React.FC<CreateBattleGamemodeItemProps> = ({
  itemType,
  itemTitleId,
  itemTitleDefault,
  itemGamemode,
  itemDescriptionId,
  itemDescriptionDefault,
  itemIcon: ItemIcon,
  selectedMode,
  selectedVersus,
  data,
  onSelect,
  isCrazy,
}) => {
  const isSelectable = useMemo(() => {
    if (
      itemGamemode === BattleMode.TERMINAL &&
      selectedMode === BattleMode.GROUP
    ) {
      return false;
    }

    if (isCrazy && itemGamemode === BattleMode.GROUP) {
      return false;
    }

    if (
      itemGamemode === BattleMode.GROUP &&
      selectedMode === BattleMode.TERMINAL
    ) {
      return false;
    }

    if (
      (itemGamemode === BattleMode.JACKPOT &&
        selectedMode === BattleMode.GROUP) ||
      (itemGamemode === BattleMode.GROUP && selectedMode === BattleMode.JACKPOT)
    ) {
      return false;
    }

    return true;
  }, [itemGamemode, selectedMode, isCrazy]);

  const hasSelectedVersus = data.some((item) => item.value === selectedVersus);

  const isSpecialMode =
    selectedMode === BattleMode.TERMINAL ||
    selectedMode === BattleMode.JACKPOT ||
    isCrazy;

  const shouldHighlight =
    selectedMode === itemGamemode ||
    (isSpecialMode && hasSelectedVersus && itemTitleDefault !== "Group");

  const isValidPlayerMode = (playerMode: string) => {
    if (
      itemTitleDefault === "Group" &&
      playerMode === BattlePlayerMode.TWO_V_TWO
    ) {
      return false;
    }
    return true;
  };

  return (
    <div
      className={twMerge(
        "flex items-center justify-center gap-4 p-4 border-l-2 w-full bg-dark-1 rounded-lg border-transparent transition-colors duration-200 ease-out",
        shouldHighlight && BorderColorsForTitleType[itemType],
        !shouldHighlight && "bg-dark-2",
        !isSelectable && "opacity-50 cursor-not-allowed",
      )}
    >
      <ItemIcon
        className={twMerge(
          "text-light-3 transition-colors duration-200 ease-out size-6 mx-3",
          shouldHighlight && IconColorsForTitleType[itemType],
        )}
      />
      <div className="flex flex-col gap-2 w-full">
        <div className="flex items-center justify-between">
          <span
            className={twMerge(
              "font-bold text-white text-sm",
              !isSelectable && "text-gray-500",
            )}
          >
            <Trans id={itemTitleId} message={itemTitleDefault} />
          </span>

          <TooltipProvider delayDuration={0}>
            <Tooltip>
              <TooltipTrigger>
                <InfoFilled className="size-4 text-light-4" />
              </TooltipTrigger>
              <TooltipContent>
                <Trans
                  id={itemDescriptionId}
                  message={itemDescriptionDefault}
                />
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </div>
        <div
          className={twMerge(
            "flex w-fit items-center gap-1 rounded-xl bg-dark-2 p-1 border border-transparent",
            !shouldHighlight && "bg-dark-1",
          )}
        >
          {data.map((item) => {
            const isValid = isValidPlayerMode(item.value);
            return (
              <Button
                key={item.value}
                size="sm"
                variant={
                  (selectedMode === itemGamemode &&
                    selectedVersus === item.value) ||
                  (isSpecialMode &&
                    selectedVersus === item.value &&
                    itemTitleDefault !== "Group")
                    ? "default"
                    : "ghost"
                }
                onClick={() => {
                  if (isSelectable && isValid) {
                    onSelect(itemGamemode, item.value as BattlePlayerMode);
                  }
                }}
                className={twMerge(
                  "font-semibold",
                  (!isValid || !isSelectable) &&
                    "opacity-50 cursor-not-allowed",
                )}
                disabled={!isValid || !isSelectable}
              >
                {item.label}
              </Button>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export default CreateBattleGamemodeItem;
