import { twMerge } from "tailwind-merge";

import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { Icons } from "@/constants/icons";
import type { BattleGamemodeForm } from "@/features/battles/constants";
import { EBattleMode, EBattlePlayerMode } from "@/features/battles/constants";

interface CreateBattleGamemodeItemProps {
  itemTitle: BattleGamemodeForm;
  itemGamemode: EBattleMode;
  itemDescription: string;
  itemIcon: React.FC<React.SVGProps<SVGSVGElement>>;
  selectedMode: EBattleMode;
  selectedVersus: EBattlePlayerMode;
  isCrazy?: boolean;
  data: {
    label: string;
    value: string;
  }[];
  onSelect: (value: string, playerMode: EBattlePlayerMode) => void;
}

const BorderColorsForTitleType = {
  Normal: "border-gold-main",
  Group: "border-[#71E42A]",
  Team: "border-[#FF4D4D]",
};

const IconColorsForTitleType = {
  Normal: "text-gold-main",
  Group: "text-[#71E42A]",
  Team: "text-[#FF4D4D]",
};

const GradientColorForTitleType = {
  Normal: "#2D291A",
  Group: "#1A2D1A",
  Team: "#2D1A1A",
};

const CreateBattleGamemodeItem: React.FC<CreateBattleGamemodeItemProps> = ({
  itemTitle,
  itemGamemode,
  itemDescription,
  itemIcon: ItemIcon,
  selectedMode,
  selectedVersus,
  data,
  onSelect,
  isCrazy,
}) => {
  const isSelectable = () => {
    if (
      itemGamemode === EBattleMode.TERMINAL &&
      selectedMode === EBattleMode.GROUP
    ) {
      return false;
    }

    if (
      selectedMode === EBattleMode.CURSED &&
      itemGamemode === EBattleMode.GROUP
    ) {
      return false;
    }

    if (
      itemGamemode === EBattleMode.GROUP &&
      selectedMode === EBattleMode.TERMINAL
    ) {
      return false;
    }

    if (
      (itemGamemode === EBattleMode.JACKPOT &&
        selectedMode === EBattleMode.GROUP) ||
      (itemGamemode === EBattleMode.GROUP &&
        selectedMode === EBattleMode.JACKPOT)
    ) {
      return false;
    }

    return true;
  };

  const hasSelectedVersus = data.some((item) => item.value === selectedVersus);

  const isSpecialMode =
    selectedMode === EBattleMode.TERMINAL ||
    selectedMode === EBattleMode.JACKPOT ||
    selectedMode === EBattleMode.CURSED;

  const shouldHighlight =
    selectedMode === itemGamemode ||
    (isSpecialMode && hasSelectedVersus && itemTitle !== "Group");

  const isGamemodeSelectable = isSelectable();

  const isValidPlayerMode = (playerMode: string) => {
    if (itemTitle === "Group" && playerMode === EBattlePlayerMode.TWO_V_TWO) {
      return false;
    }
    return true;
  };

  return (
    <div
      className={twMerge(
        "flex flex-col gap-6 p-6 border-l-2 w-full bg-dark-3 rounded transition-colors duration-200 ease-out",
        BorderColorsForTitleType[itemTitle],
        !shouldHighlight && "border-transparent",
        !isGamemodeSelectable && "opacity-50 cursor-not-allowed",
      )}
      style={
        shouldHighlight && isGamemodeSelectable
          ? {
              background: `linear-gradient(90deg, ${GradientColorForTitleType[itemTitle]} 0%, #181A22 50%)`,
            }
          : {}
      }
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <ItemIcon
            className={twMerge(
              "text-[#707689] transition-colors duration-200 ease-out",
              shouldHighlight && IconColorsForTitleType[itemTitle],
              // IconColorsForTitleType[itemTitle],
            )}
          />
          <div
            className={twMerge(
              "font-bold text-white",
              !isGamemodeSelectable && "text-gray-500",
            )}
          >
            {itemTitle}
          </div>
        </div>
        <TooltipProvider delayDuration={0}>
          <Tooltip>
            <TooltipTrigger>
              <Icons.InfoFilled className="size-5 text-gray-extra-light" />
            </TooltipTrigger>
            <TooltipContent>{itemDescription}</TooltipContent>
          </Tooltip>
        </TooltipProvider>
      </div>
      <div
        className={twMerge(
          "flex w-fit items-center gap-1 rounded-md bg-gray-secondary p-1 pb-1.5",
          !shouldHighlight && "bg-dark-secondary border-none",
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
                  itemTitle !== "Group")
                  ? "default"
                  : "ghost"
              }
              onClick={() => {
                if (isGamemodeSelectable && isValid) {
                  onSelect(itemGamemode, item.value as EBattlePlayerMode);
                }
              }}
              className={twMerge(
                "font-semibold",
                (!isValid || !isGamemodeSelectable) &&
                  "opacity-50 cursor-not-allowed",
              )}
              disabled={!isValid || !isGamemodeSelectable}
            >
              {item.label}
            </Button>
          );
        })}
      </div>
    </div>
  );
};

export default CreateBattleGamemodeItem;
