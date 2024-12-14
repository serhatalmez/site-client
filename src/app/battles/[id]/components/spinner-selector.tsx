import { twMerge } from "tailwind-merge";

interface SpinnerSelectorProps {
  isRunning?: boolean;
}

export const SpinnerSelector = ({ isRunning }: SpinnerSelectorProps) => {
  if (!isRunning) return null;

  return (
    <div
      className={twMerge(
        "absolute left-1/2 top-1/2 z-10 -translate-x-1/2 -translate-y-1/2 rotate-90 transform py-24 opacity-80",
      )}
    >
      <svg
        width="584"
        height="5"
        viewBox="0 0 584 5"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-5 w-64"
      >
        <rect width="584" height="5" fill="url(#paint0_linear_2750_57)" />
        <defs>
          <linearGradient
            id="paint0_linear_2750_57"
            x1="0"
            y1="2.5"
            x2="584"
            y2="2.5"
            gradientUnits="userSpaceOnUse"
          >
            <stop stop-color="#737373" stop-opacity="0.05" />
            <stop offset="0.495" stop-color="#737373" />
            <stop offset="1" stop-color="#737373" stop-opacity="0.05" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  );
};
