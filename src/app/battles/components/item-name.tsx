import { cn } from "@/lib/utils";

interface ItemNameProps {
  className?: string;
  name: string;
  breakLine?: boolean;
  spinItem?: boolean;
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
  spinItem,
  displayWearContainer = true,
}) => {
  breakLine = breakLine || spinItem;

  const components = extractComponents(name);

  return (
    <div
      className={cn(
        "flex items-center size-auto gap-2 relative",
        breakLine ? "flex-col" : "flex-row items-center",
        spinItem && "flex-col justify-center",
        className,
      )}
    >
      {displayWearContainer && (
        <div className="flex w-full flex-row justify-center gap-1 truncate text-xs font-medium text-white">
          {components.isStatTrak && (
            <div className="font-xs font-medium text-[#CF6A32]">ST</div>
          )}

          {components.isSouvenir && (
            <div className="font-xs font-medium text-gold-light-1">SV</div>
          )}

          <div className={"font-xs truncate font-medium text-foreground"}>
            {components.weaponName}
          </div>
        </div>
      )}

      <span
        className={
          "w-full truncate px-2 text-center text-xs font-bold text-white"
        }
      >
        {components.skinName}
      </span>
    </div>
  );
};
