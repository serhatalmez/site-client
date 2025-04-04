import Image from "next/image";
import { memo } from "react";

import { cn } from "@/lib/utils";
import { numberToBgColor } from "@/utils/number-to-color";

import { getBlurColor, getImagePath } from "./helpers/utils";

const SpinnerTile = memo(({ number }: { number: number }) => {
    const imagePath = getImagePath(number);
    const bgColor = numberToBgColor(number);

    return (
        <div
            className={cn(
                `relative overflow-hidden mx-1 my-3 mb-2 lg:mx-[4px] lg:my-[12px] 
        inline-block aspect-square h-[112px] max-lg:h-[72px] 
        rounded-sm transition-shadow duration-200`,
                bgColor,
            )}
        >
            <div
                className={cn(
                    "absolute z-0 -left-2 -top-2 h-8 w-1/2 blur-[15px] opacity-50",
                    getBlurColor(number),
                )}
            />
            <div
                className={cn(
                    "absolute z-0 -right-2 -bottom-2 h-8 w-1/2 blur-[15px] opacity-50",
                    getBlurColor(number),
                )}
            />

            <div
                className={cn(
                    "z-10 absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 transition-transform duration-300",
                )}
            >
                <Image
                    width={32}
                    height={32}
                    src={imagePath}
                    alt={`spin-tile`}
                    className="z-10 w-6 lg:w-8"
                    loading="eager"
                />
            </div>
        </div>
    );
});

export default SpinnerTile;