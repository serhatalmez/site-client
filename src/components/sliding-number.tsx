"use client";
import { useEffect, useId } from "react";
import {
  MotionValue,
  motion,
  useSpring,
  useTransform,
  motionValue,
} from "motion/react";
import useMeasure from "react-use-measure";

const TRANSITION = {
  type: "spring" as const,
  stiffness: 180,
  damping: 40,
  mass: 0.3,
};

function Digit({ value, place }: { value: number; place: number }) {
  const valueRoundedToPlace = Math.floor(value / place) % 10;
  const initial = motionValue(0);
  const animatedValue = useSpring(initial, TRANSITION);

  useEffect(() => {
    animatedValue.set(valueRoundedToPlace);
  }, [animatedValue, valueRoundedToPlace]);

  return (
    <div className="relative inline-block w-[1ch] overflow-x-visible overflow-y-clip leading-none tabular-nums">
      <div className="invisible">0</div>
      {Array.from({ length: 10 }, (_, i) => (
        <Number key={i} mv={animatedValue} number={i} />
      ))}
    </div>
  );
}

function Number({ mv, number }: { mv: MotionValue<number>; number: number }) {
  const uniqueId = useId();
  const [ref, bounds] = useMeasure();

  const y = useTransform(mv, (latest) => {
    if (!bounds.height) return 0;
    const placeValue = latest % 10;
    const offset = (10 + number - placeValue) % 10;
    let memo = offset * bounds.height;

    if (offset > 5) {
      memo -= 10 * bounds.height;
    }

    return memo;
  });

  // don't render the animated number until we know the height
  if (!bounds.height) {
    return (
      <span ref={ref} className="invisible absolute">
        {number}
      </span>
    );
  }

  return (
    <motion.span
      style={{ y }}
      layoutId={`${uniqueId}-${number}`}
      className="absolute inset-0 flex items-center justify-center"
      transition={TRANSITION}
      ref={ref}
    >
      {number}
    </motion.span>
  );
}

type SlidingNumberProps = {
  value: number;
  padStart?: boolean;
  decimalSeparator?: string;
  maxDecimalPlaces?: number;
};

export function SlidingNumber({
  value,
  padStart = false,
  decimalSeparator = ".",
  maxDecimalPlaces = 2,
}: SlidingNumberProps) {
  const absValue = Math.abs(value);
  const [integerPart, decimalPart] = absValue.toString().split(".");
  const integerValue = parseInt(integerPart, 10);
  const paddedInteger =
    padStart && integerValue < 10 ? `0${integerPart}` : integerPart;
  const integerDigits = paddedInteger.split("");
  const integerPlaces = integerDigits.map((_, i) =>
    Math.pow(10, integerDigits.length - i - 1),
  );

  // Truncate decimal part if maxDecimalPlaces is specified
  const truncatedDecimalPart =
    maxDecimalPlaces > 0
      ? (decimalPart || "")
          .slice(0, maxDecimalPlaces)
          .padEnd(maxDecimalPlaces, "0")
      : decimalPart;

  // Helper function to determine if comma should be placed after a digit
  const shouldAddComma = (index: number) => {
    const remainingDigits = integerDigits.length - index - 1;
    return remainingDigits > 0 && remainingDigits % 3 === 0;
  };

  return (
    <div className="flex items-center tabular-nums">
      {value < 0 && "-"}
      {integerDigits.map((_, index) => (
        <div key={`digit-group-${index}`} className="flex items-center">
          <Digit
            key={`pos-${integerPlaces[index]}`}
            value={integerValue}
            place={integerPlaces[index]}
          />
          {shouldAddComma(index) && <span>,</span>}
        </div>
      ))}
      {truncatedDecimalPart && (
        <>
          <span>{decimalSeparator}</span>
          {truncatedDecimalPart.split("").map((_, index) => (
            <Digit
              key={`decimal-${index}`}
              value={parseInt(truncatedDecimalPart, 10)}
              place={Math.pow(10, truncatedDecimalPart.length - index - 1)}
            />
          ))}
        </>
      )}
    </div>
  );
}
