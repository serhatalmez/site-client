import { twMerge } from "tailwind-merge";

import { Button } from "@/components/ui/button";
import { Icons } from "@/constants/icons";
import type {
  BattleGamemodeForm,
  EBattleMode,
  EBattlePlayerMode,
} from "@/features/battles/constants";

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
  return (
    <div
      className={twMerge(
        "flex flex-col gap-6 p-6 border-l-2 w-full bg-[#181A22] rounded",
        BorderColorsForTitleType[itemTitle],
        selectedMode !== itemGamemode && "bg-sidebar border-none",
      )}
      style={
        selectedMode === itemGamemode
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
          selectedMode !== itemGamemode && "bg-dark-secondary border-none",
        )}
      >
        {data.map((item) => (
          <Button
            key={item.value}
            size="sm"
            variant={
              selectedMode === itemGamemode
                ? selectedVersus === item.value
                  ? "default"
                  : "ghost"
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
