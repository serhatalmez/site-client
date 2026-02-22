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
        "flex items-center justify-center gap-4 p-4 w-full bg-light-5 rounded-lg border-transparent transition-colors duration-200 ease-out",
        shouldHighlight && BorderColorsForTitleType[itemType],
        !shouldHighlight && "bg-dark-1",
        !isSelectable && "opacity-50 pointer-events-none",
      )}
    >
      <ItemIcon
        className={twMerge(
          "text-light-4 transition-colors duration-200 ease-out size-6 mx-4",
          shouldHighlight && IconColorsForTitleType[itemType],
        )}
      />
      <div className="flex flex-col gap-2 w-full">
        <span
          className={twMerge(
            "font-bold text-light-4 text-sm flex items-start gap-2 w-full justify-between",
            shouldHighlight && "text-white",
          )}
        >
          <Trans id={itemTitleId} message={itemTitleDefault} />
          <TooltipProvider delayDuration={0}>
            <Tooltip>
              <TooltipTrigger>
                <InfoFilled className="size-4" />
              </TooltipTrigger>
              <TooltipContent>
                <Trans
                  id={itemDescriptionId}
                  message={itemDescriptionDefault}
                />
              </TooltipContent>
            </Tooltip>
          </TooltipProvider>
        </span>

        <div
          className={twMerge(
            "flex w-fit items-center gap-1 rounded-xl bg-dark-2 p-1 border border-transparent",
            !shouldHighlight && "border-dark-1",
          )}
        >
          {data.map((item) => {
            const isValid = isValidPlayerMode(item.value);
            return (
              <Button
                key={item.value}
                size="xs"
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
                  "font-semibold !h-7",
                  (!isValid || !isSelectable) &&
                    "opacity-50 cursor-not-allowed",
                  !shouldHighlight && "text-light-4",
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
