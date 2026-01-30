import { cn } from "@/lib/utils";

const ColorSet = {
  rolling: {
    stroke: "#727D96",
    fill: "#242B32",
    textColor: "text-[#929EB7]",
    matrix: "0 0 0 0 0.447058 0 0 0 0 0.517647 0 0 0 0 0.592157 0 0 0 0.3 0",
    matrixSecond: "0 0 0 0 1 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0",
  },
  win: {
    stroke: "#00FF6A",
    fill: "#0D3827",
    textColor: "text-[#00FF6A]",
    matrix: "0 0 0 0 0 0 0 0 0 1 0 0 0 0 0.415686 0 0 0 0.3 0",
    matrixSecond: "0 0 0 0 0 0 0 0 0 1 0 0 0 0 0.415686 0 0 0 0.2 0",
  },
  lose: {
    stroke: "#FF4D4D",
    fill: "#401515",
    textColor: "text-[#FF4D4D]",
    matrix: "0 0 0 0 1 0 0 0 0 0.301961 0 0 0 0 0.301961 0 0 0 0.3 0",
    matrixSecond: "0 0 0 0 1 0 0 0 0 0.301961 0 0 0 0 0.301961 0 0 0 0.2 0",
  },
};

interface DiceResultItemProps {
  resultType: "rolling" | "win" | "lose";
  rolled: number;
  show?: boolean;
}

const DiceResultItem = ({
  resultType = "rolling",
  rolled = 50,
  show = true,
}: Partial<DiceResultItemProps>) => {
  return (
    <div className="absolute pointer-events-none -top-1.5 z-50 flex left-0 w-full -translate-y-1/2 items-center px-4">
      <div
        className={cn(
          "relative transition-all duration-200",
          !show && "opacity-0 scale-50",
          show && resultType === "rolling" && "scale-75 delay-150",
        )}
        style={{
          left: `calc(${rolled}% - 40px)`,
        }}
      >
        <div
          className={cn(
            "absolute size-full flex items-center justify-center font-semibold left-0 top-0 z-50 text-xs transition-all duration-200",
            ColorSet[resultType].textColor,
          )}
        >
          {rolled}
        </div>
        <svg
          width="74"
          height="80"
          viewBox="0 0 74 80"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <g filter="url(#filter0_di_394_12410)">
            <path
              d="M33.0488 13.2378C35.2146 11.9874 37.883 11.9874 40.0488 13.2378L57.2975 23.1964C59.4633 24.4468 60.7975 26.7577 60.7975 29.2586V49.1756C60.7975 51.6765 59.4633 53.9874 57.2975 55.2378L36.5488 67.2171L15.8 55.2378C13.6342 53.9874 12.3 51.6765 12.3 49.1757V29.2586C12.3 26.7577 13.6342 24.4468 15.8 23.1964L33.0488 13.2378Z"
              className="transition-colors duration-200"
              fill={ColorSet[resultType].fill}
            />
            <path
              d="M33.2991 13.6712C35.3102 12.5101 37.788 12.5101 39.7991 13.6712L57.0471 23.6292C59.0581 24.7903 60.297 26.9361 60.2971 29.2581V49.1761C60.297 51.4981 59.0581 53.644 57.0471 54.805L36.5481 66.64L16.05 54.805C14.0391 53.644 12.8002 51.4981 12.8 49.1761V29.2581C12.8002 26.9361 14.0391 24.7903 16.05 23.6292L33.2991 13.6712Z"
              stroke={ColorSet[resultType].stroke}
              className="transition-colors duration-200"
              stroke-opacity="0.1"
            />
          </g>
          <defs>
            <filter
              id="filter0_di_394_12410"
              x="4.86374e-05"
              y="1.81198e-05"
              width="73.0973"
              height="79.5171"
              filterUnits="userSpaceOnUse"
              color-interpolation-filters="sRGB"
            >
              <feFlood flood-opacity="0" result="BackgroundImageFix" />
              {resultType !== "rolling" && (
                <>
                  <feColorMatrix
                    in="SourceAlpha"
                    type="matrix"
                    values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                    result="hardAlpha"
                  />
                  <feColorMatrix
                    type="matrix"
                    className="transition-colors duration-200"
                    values={ColorSet[resultType].matrix}
                  />
                </>
              )}
              <feOffset />
              <feGaussianBlur stdDeviation="6.15" />
              <feComposite in2="hardAlpha" operator="out" />
              <feBlend
                mode="normal"
                in2="BackgroundImageFix"
                result="effect1_dropShadow_394_12410"
              />
              <feBlend
                mode="normal"
                in="SourceGraphic"
                in2="effect1_dropShadow_394_12410"
                result="shape"
              />
              <feColorMatrix
                in="SourceAlpha"
                type="matrix"
                values="0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 0 127 0"
                result="hardAlpha"
              />
              <feOffset dy="-4" />
              <feGaussianBlur stdDeviation="6" />
              <feComposite
                in2="hardAlpha"
                operator="arithmetic"
                k2="-1"
                k3="1"
              />
              <feColorMatrix
                type="matrix"
                values={ColorSet[resultType].matrixSecond}
                className="transition-colors duration-200"
              />
              <feBlend
                mode="normal"
                in2="shape"
                result="effect2_innerShadow_394_12410"
              />
            </filter>
          </defs>
        </svg>
      </div>
    </div>
  );
};

export default DiceResultItem;
