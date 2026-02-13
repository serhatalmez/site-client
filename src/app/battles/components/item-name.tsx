import { GRADE_TO_COLORS } from "@/features/battles/constants";
import { cn } from "@/lib/utils";
import type { PRICE_COLORS } from "@/utils/price-to-color";

interface ItemNameProps {
  className?: string;
  name: string;
  breakLine?: boolean;
  spinItem?: boolean;
  color?: string;
  displayWearContainer?: boolean;
  itemNameStyles?: string;
  skinNameStyles?: string;
}

interface ItemComponents {
  isKnife: boolean;
  isStatTrak: boolean;
  isSouvenir: boolean;
  weaponName: string;
  skinName: string;
  isSticker?: boolean;
  tournamentInfo?: string;
}

const extractComponents = (str: string): ItemComponents => {
  const components: ItemComponents = {
    isKnife: false,
    isStatTrak: false,
    isSouvenir: false,
    weaponName: "",
    skinName: "",
  };

  components.isStatTrak = str.includes("StatTrak™");
  components.isSouvenir = str.toLowerCase().includes("souvenir");
  components.isKnife = [
    "Knife",
    "Karambit",
    "Bayonet",
    "Daggers",
    "Butterfly",
  ].some((knife) => str.includes(knife));
  components.isSticker = str.startsWith("Sticker |");

  if (components.isSticker) {
    const tournamentMatch = str.match(/\|([^|]+)\|([^(]+)/);
    if (tournamentMatch) {
      components.tournamentInfo = tournamentMatch[2].trim();
    }
  }

  const parts = str.split("|").map((part) => part.trim());
  if (parts.length >= 2) {
    components.weaponName = parts[0]
      .replace("StatTrak™", "")
      .replace("Souvenir", "")
      .replace("★", "")
      .trim();

    const wearMatch = parts[1].match(/\((.*?)\)/);
    if (wearMatch) {
      components.skinName = parts[1].replace(`(${wearMatch[1]})`, "").trim();
    } else {
      components.skinName = parts[1];
    }
  } else {
    components.weaponName = str;
    if (components.isKnife) {
      components.weaponName = components.weaponName.replace("★", "").trim();
      components.skinName = "Vanilla";
    }
  }
  return components;
};

export const ItemName: React.FC<ItemNameProps> = ({
  name,
  breakLine,
  className,
  color,
  spinItem,
  displayWearContainer = true,
  itemNameStyles = "text-light-3",
  skinNameStyles,
}) => {
  breakLine = breakLine || spinItem;

  const components = extractComponents(name);

  const colorSet =
    GRADE_TO_COLORS[(color as keyof typeof PRICE_COLORS) || "unknown"] ||
    GRADE_TO_COLORS.unknown;

  return (
    <div
      className={cn(
        "flex items-center size-auto relative",
        breakLine ? "flex-col" : "flex-row items-center",
        spinItem && "flex-col justify-center",
        className,
      )}
    >
      {displayWearContainer && (
        <span
          className={cn(
            "inline-flex w-full flex-row justify-center gap-1 truncate font-medium text-white text-xs",
            itemNameStyles,
          )}
        >
          {components.isStatTrak && (
            <span className="truncate text-[#CF6A32]">ST</span>
          )}

          {components.isSouvenir && (
            <span className="truncate text-yellow-3">SV</span>
          )}

          <span className={"truncate"}>{components.weaponName}</span>
        </span>
      )}

      <span
        className={cn(
          "w-full truncate text-ellipsis px-1 text-sm *:text-center font-semibold text-white text-nowrap",
          skinNameStyles,
        )}
        style={{ color: colorSet.main }}
      >
        {components.skinName}
      </span>
    </div>
  );
};
