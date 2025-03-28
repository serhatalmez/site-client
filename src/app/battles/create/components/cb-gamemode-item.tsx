import { twMerge } from "tailwind-merge";

import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import type {
  BattleGamemodeForm,
  EBattlePlayerMode,
} from "@/features/battles/constants";
import { EBattleMode } from "@/features/battles/constants";

interface CreateBattleGamemodeItemProps {
  itemTitle: BattleGamemodeForm;
  itemGamemode: EBattleMode;
  itemDescription: string;
  itemIcon: React.FC<React.SVGProps<SVGSVGElement>>;
  selectedMode: EBattleMode;
  selectedVersus: EBattlePlayerMode;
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
}) => {
  const hasSelectedVersus = data.some((item) => item.value === selectedVersus);

  const isSpecialMode =
    selectedMode === EBattleMode.TERMINAL ||
    selectedMode === EBattleMode.JACKPOT;

  const isGroupWithSpecialMode = itemTitle === "Group" && isSpecialMode;

  const shouldHighlight =
    selectedMode === itemGamemode ||
    (isSpecialMode && hasSelectedVersus && !isGroupWithSpecialMode);

  return (
    <div
      className={twMerge(
        "flex flex-col gap-6 p-6 border-l-2 w-full bg-[#181A22] rounded",
        BorderColorsForTitleType[itemTitle],
        !shouldHighlight && "bg-sidebar border-none",
      )}
      style={
        shouldHighlight
          ? {
              background: `linear-gradient(90deg, ${GradientColorForTitleType[itemTitle]} 0%, #181A22 50%)`,
            }
          : {}
      }
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <ItemIcon
            className={twMerge("text-white", IconColorsForTitleType[itemTitle])}
          />
          <div className="font-bold text-white">{itemTitle}</div>
        </div>
        <Icons.InfoToaster className="size-3 text-gray-extra-light" />
      </div>
      <div
        className={twMerge(
          "flex w-fit items-center gap-1 rounded-md bg-gray-secondary p-1 pb-1.5",
          !shouldHighlight && "bg-dark-secondary border-none",
        )}
      >
        {data.map((item) => (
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
            onClick={() =>
              onSelect(itemGamemode, item.value as EBattlePlayerMode)
            }
            className="font-semibold"
          >
            {item.label}
          </Button>
        ))}
      </div>
    </div>
  );
};

export default CreateBattleGamemodeItem;
