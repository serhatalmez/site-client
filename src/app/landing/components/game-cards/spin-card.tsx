import Image from "next/image";
import { twMerge } from "tailwind-merge";

import { getImagePath } from "@/app/spin/components/helpers/utils";
import { numberToColor } from "@/utils/number-to-color";

const colorToClassName = (color: "red" | "black" | "gold" | "bait") => {
  if (color === "red")
    return `bg-[radial-gradient(192.92%_192.92%_at_-55.42%_-98.33%,#657597_0%,#212631_100%)] border border-[#2D3443] [&>img]:invert [&>img]:opacity-30`;
  if (color === "black")
    return `bg-white border border-[#D6D6D6] [&>img]:invert [&>img]:opacity-50`;
  if (color === "gold") return `bg-gold-main border border-[#FEDF78]`;
  if (color === "bait") return `bg-bait-card border border-[#E17070]`;
  return "";
};

const colorToShadowColor = (color: "red" | "black" | "gold" | "bait") => {
  if (color === "red") return `#1B1F28`;
  if (color === "black") return `#A3A3A3`;
  if (color === "gold") return `#F6BC00`;
  if (color === "bait") return `#C62A2A`;
  return "";
};

const SetArray = ["8", "2", "0", "15", "4"];

const SpinGamecard = () => {
  const CDN_URL = "https://cdn.csgold.bet/assets/v2/landing";

  return (
    <>
      <div className="group relative flex size-full items-center justify-center overflow-hidden bg-gradient-to-b from-[#0F161F] to-dark-1 max-xl:hidden">
        <div className="pointer-events-none absolute top-20 size-[450px] rounded-full bg-[#FFD570] opacity-20 blur-3xl" />
        <div className="pointer-events-none absolute top-40 size-[134px] rounded-full bg-[#FFC170] opacity-100 mix-blend-plus-lighter blur-3xl" />

        <div className="absolute top-0 size-full flex items-center justify-center">
          <div className="absolute flex gap-2 transition-transform duration-1000 items-center ease-in-out">
            {SetArray.map((value, index) => {
              const number = parseInt(value, 10);
              const imagePath = getImagePath(number);
              const color = numberToColor(number);
              const bgColor = colorToClassName(color);

              return (
                <div
                  key={index}
                  className={twMerge(
                    "size-24 rounded-md flex items-center justify-center",
                    bgColor,
                    color === "gold" &&
                      "[filter:drop-shadow(0px_0px_8px_rgba(253,210,90,0.6))] size-28 group-hover:size-32 transition-all duration-500 ease-in-out",
                    index === 0 && "mix-blend-soft-light opacity-50",
                    index === 4 && "opacity-60",
                  )}
                  style={{
                    boxShadow: `0px 5px 0px ${colorToShadowColor(color)}`,
                  }}
                >
                  <Image
                    width={0}
                    height={0}
                    src={imagePath}
                    alt={`spin-tile`}
                    className={twMerge(
                      "z-10 size-12 grayscale",
                      color === "gold" &&
                        "group-hover:size-16 transition-all duration-500 ease-in-out",
                    )}
                    loading="eager"
                  />
                </div>
              );
            })}
          </div>
        </div>

        <div className="pointer-events-none absolute top-20 size-[500px] rounded-full bg-[#FFC170] opacity-40 blur-3xl" />
        <div className="pointer-events-none absolute inset-y-0 left-1/2 z-30 mx-auto h-full w-[2px] bg-light-1"></div>
      </div>
      <div className="h-40 w-full xl:hidden">
        <Image
          src={`${CDN_URL}/spin-alternative.png`}
          alt="Case Bottom"
          fill
          className="size-full"
        />
      </div>
    </>
  );
};

export default SpinGamecard;
