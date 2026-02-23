import Image from "next/image";

import { ItemName } from "@/app/battles/components/item-name";
import { GRADE_TO_COLORS } from "@/features/battles/constants";
import { resultCircleStyles } from "@/features/upgrader/constants";
import type {
  UpgraderResultType,
  UpgraderSkinInterface,
} from "@/features/upgrader/types";
import Coin from "@/icons/coin.svg";
import { commafy } from "@/utils/commafy";
import type { PRICE_COLORS } from "@/utils/price-to-color";
import { getPriceColorKey } from "@/utils/price-to-color";

interface UpgraderResultProps {
  type: UpgraderResultType;
  selectedSkin?: UpgraderSkinInterface | null;
  clearSkin: () => void;
  playMultiplier: number;
}

const UpgraderResult = ({
  type,
  selectedSkin,
  playMultiplier,
  clearSkin,
}: UpgraderResultProps) => {
  const styles = resultCircleStyles(type || "selected");
  const middleCircleBackground = styles.middleCircleBackground;

  const color = getPriceColorKey(selectedSkin?.price || 0, 100);
  const colorSet =
    GRADE_TO_COLORS[color as keyof typeof PRICE_COLORS] ||
    GRADE_TO_COLORS.unknown;

  const backgroundImage = `url(/assets/battles/glows/${color}.webp)`;

  const backgroundColor = colorSet?.main || GRADE_TO_COLORS.unknown.background;

  return (
    <div
      className="h-full min-h-72 cursor-pointer rounded-xl bg-dark-1 py-6 2xl:min-h-0 2xl:rounded-l-none 2xl:rounded-r-xl"
      onClick={clearSkin}
    >
      <div
        className="relative flex h-full items-center justify-center 2xl:pr-16"
        // style={{ background: circleBackground }}
      >
        <div className="absolute flex h-full items-center justify-center">
          {selectedSkin && (
            <div className="flex h-full flex-col justify-between">
              <ItemName
                breakLine
                name={selectedSkin.name || ""}
                className="w-full gap-2 text-center text-white"
              />
              <div className="z-50 mt-4 flex flex-col items-center gap-3">
                <div className="flex items-center justify-center gap-1.5">
                  <Coin className="size-3.5" />
                  <div className="text-lg font-bold text-light-1">
                    {commafy(selectedSkin?.price || 0)}
                  </div>
                </div>

                {/* Multiplier display */}
                <p
                  className={"text-sm font-medium text-light-2 transition-all"}
                >
                  {playMultiplier}x
                </p>
              </div>
            </div>
          )}
        </div>

        <div
          className="relative flex aspect-square size-36 items-center justify-center rounded-full bg-dark-2"
          style={{ background: middleCircleBackground }}
        >
          {selectedSkin ? (
            <>
              <Image
                src={selectedSkin.imageUrl || ""}
                alt="item"
                className="z-50 object-contain drop-shadow-lg"
                preload
                width={200}
                height={200}
              />
              <div
                className="absolute left-1/2 top-1/2 size-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-60 blur-2xl"
                style={{
                  backgroundColor: backgroundColor,
                  backgroundImage: backgroundImage,
                  backgroundPosition: "50% 50%",
                  backgroundSize: "cover",
                }}
              />
            </>
          ) : (
            <div className="text-[64px] font-bold text-dark-1">?</div>
          )}
        </div>
      </div>
    </div>
  );
};

export default UpgraderResult;
