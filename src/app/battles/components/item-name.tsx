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
}) => {
  breakLine = breakLine || spinItem;

  const components = extractComponents(name);

  const colorSet =
    GRADE_TO_COLORS[(color as keyof typeof PRICE_COLORS) || "unknown"] ||
    GRADE_TO_COLORS.unknown;

  return (
    <div
      className={cn(
        "flex items-center size-auto gap-0.5 relative",
        breakLine ? "flex-col" : "flex-row items-center",
        spinItem && "flex-col justify-center",
        className,
      )}
    >
      {displayWearContainer && (
        <div
          className={cn(
            "flex w-full flex-row justify-center gap-1 truncate font-medium text-white !leading-tight",
            spinItem ? "max-md:text-xs text-sm" : "text-xs",
          )}
        >
          {components.isStatTrak && (
            <div className="truncate font-medium text-[#CF6A32]">ST</div>
          )}

          {components.isSouvenir && (
            <div className="truncate font-medium text-yellow-3">SV</div>
          )}

          <div className={"truncate font-medium text-foreground"}>
            {components.weaponName}
          </div>
        </div>
      )}

      <span
        className={cn(
          "w-full truncate text-ellipsis px-2 text-center font-semibold text-white !leading-tight",
          spinItem ? "max-md:text-sm text-base" : "text-sm",
        )}
        style={{
          color: colorSet?.main || "white",
        }}
      >
        {components.skinName}
      </span>
    </div>
  );
};
