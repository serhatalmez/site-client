import Image from "next/image";
import { twMerge } from "tailwind-merge";

import { getImagePath } from "@/app/spin/components/helpers/utils";
import { numberToBgColor, numberToColor } from "@/utils/number-to-color";

const colorToClassName = (
  color: "red" | "black" | "gold" | "bait",
  tile?: boolean,
) => {
  if (color === "red") return `bg-white-card border border-[#D6D6D6]`;
  if (color === "black") return `bg-spin-card-ct border border-[#2D3443]`;
  if (color === "gold") return `bg-gold-card border border-[#FEDF78]`;
  if (color === "bait") return `bg-bait-card border border-[#E17070]`;
  return "";
};

const SetArray = [
  "2",
  "8",
  "3",
  "8",
  "4",
  "16",
  "12",
  "5",
  "10",
  "0",
  "15",
  "6",
];

const SpinGamecard = () => {
  return (
    <div className="group relative flex size-full items-center justify-center overflow-hidden bg-gradient-to-b from-[#0F161F] to-dark-1">
      <div className="z-20 absolute top-56 mx-auto size-64 scale-[2.25] transition-transform duration-1000 ease-in group-hover:rotate-[360deg]">
        {SetArray.map((value, index) => {
          const angle = (index * 30 * Math.PI) / 180; // 30 degrees per square
          const radius = 46; // Increased from 40 to create a gap
          const left = 50 + radius * Math.cos(angle);
          const top = 50 + radius * Math.sin(angle);
          const number = parseInt(value, 10);
          const imagePath = getImagePath(number);
          const color = numberToColor(number);
          const bgColor = colorToClassName(color, false);

          return (
            <div
              key={index}
              className={twMerge(
                "absolute size-12 -translate-x-1/2 -translate-y-1/2 rounded-lg flex items-center justify-center",
                bgColor,
                color === "gold" && "shadow-gold-glow",
              )}
              style={{
                left: `${left}%`,
                top: `${top}%`,
                transform: `translate(-50%, -50%) rotate(${index * 30}deg)`,
              }}
            >
              <Image
                width={20}
                height={20}
                src={imagePath}
                alt={`spin-tile`}
                className="z-10 rotate-90"
                loading="eager"
              />
            </div>
          );
        })}
        <div className="absolute left-1/2 top-1/2 z-10 size-16 -translate-x-1/2 -translate-y-1/2 rounded-full bg-dark-1"></div>
      </div>

      <div className="absolute size-96 bg-[#FFD570] rounded-full top-32 blur-[150px] pointer-events-none opacity-50"></div>
      <div className="absolute size-96 bg-[#ffffff0f] rounded-full -top-64 blur-[150px] pointer-events-none"></div>
      <div className="z-30 absolute top-0 bottom-0 left-1/2 mx-auto h-full w-[2px] bg-light-1 pointer-events-none"></div>
    </div>
  );
};

export default SpinGamecard;
