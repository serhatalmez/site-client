import Image from "next/image";
import { twMerge } from "tailwind-merge";

import { ItemName } from "@/app/(csgold)/battles/components/item-name";
import { GRADE_TO_COLORS } from "@/features/battles/constants";
import { resultCircleStyles } from "@/features/upgrader/constants";
import { type UpgraderResultComponentProps } from "@/features/upgrader/types";
import Coin from "@/icons/coin.svg";
import { commafy } from "@/utils/commafy";
import type { PRICE_COLORS } from "@/utils/price-to-color";
import { getPriceColorKey } from "@/utils/price-to-color";
const UpgraderResult = ({
  type,
  skinValue,
  selectedSkin,
  clearSkin,
}: UpgraderResultComponentProps) => {
  const styles = resultCircleStyles(type || "selected");
  const middleCircleBackground = styles.middleCircleBackground;
  const mainBackground = styles.mainBackground;
  const circleBackground = styles.circleBackground;
  const color = getPriceColorKey(skinValue || 0, 100);
  const colorSet =
    GRADE_TO_COLORS[color as keyof typeof PRICE_COLORS] ||
    GRADE_TO_COLORS.unknown;

  const backgroundImage = `url(/assets/battles/glows/${color}.webp)`;
  const backgroundColor =
    colorSet?.background || GRADE_TO_COLORS.unknown.background;
  return (
    <div
      className="h-[309px] min-h-[309px] w-[318px] min-w-[318px] cursor-pointer rounded-2xl p-px pt-[0.5px]"
      style={{ background: mainBackground }}
      onClick={clearSkin}
    >
      <div
        className="relative flex size-full items-center justify-center rounded-2xl"
        style={{ background: circleBackground }}
      >
        <div className="absolute flex size-full items-center justify-center px-8 py-4">
          <div className="flex size-full flex-col justify-between">
            {selectedSkin && (
              <>
                <ItemName
                  breakLine
                  name={selectedSkin.name || ""}
                  className="mb-1 w-full text-center text-white"
                />

                <div className="mb-4 flex items-center justify-center gap-1">
                  <Coin className="size-[14px]" />
                  <div className="text-sm font-bold text-light-1">
                    {commafy(skinValue || 0)}
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
        <div
          className={twMerge(
            "flex size-[207px] items-center justify-center rounded-full ",
            !selectedSkin && "border border-solid border-dark-1",
          )}
        >
          <div
            className="relative flex size-3/4 items-center justify-center rounded-full bg-dark-2"
            style={{ background: middleCircleBackground }}
          >
            {selectedSkin ? (
              <>
                <Image
                  src={selectedSkin.imageUrl || ""}
                  alt="item"
                  className="z-50 object-contain drop-shadow-lg"
                  width={200}
                  height={200}
                />
                <div
                  className="absolute left-1/2 top-1/2 size-full -translate-x-1/2 -translate-y-1/2 rounded-full"
                  style={{
                    backgroundColor: backgroundColor,
                    backgroundImage: backgroundImage,
                    backgroundPosition: "50% 50%",
                    backgroundSize: "cover",
                  }}
                />
              </>
            ) : (
              <div className="text-[60px] font-bold text-light-5">?</div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpgraderResult;
