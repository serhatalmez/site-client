"use client";
import { memo, useEffect, useId, useMemo } from "react";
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
  stiffness: 32,
  damping: 6,
  mass: 0.2,
};

const Digit = memo(function Digit({
  value,
  place,
}: {
  value: number;
  place: number;
}) {
  const valueRoundedToPlace = Math.floor(value / place) % 10;
  const initial = motionValue(0);
  const animatedValue = useSpring(initial, TRANSITION);

  useEffect(() => {
    animatedValue.set(valueRoundedToPlace);
  }, [animatedValue, valueRoundedToPlace]);

  return (
    <div className="relative inline-block w-[1ch] overflow-y-clip overflow-x-visible tabular-nums leading-none">
      <div className="invisible">0</div>
      {Array.from({ length: 10 }, (_, i) => (
        <Number key={i} mv={animatedValue} number={i} />
      ))}
    </div>
  );
});

const Number = memo(function Number({
  mv,
  number,
}: {
  mv: MotionValue<number>;
  number: number;
}) {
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
});

type SlidingNumberProps = {
  value: number;
  padStart?: boolean;
  decimalSeparator?: string;
  maxDecimalPlaces?: number;
};

const SlidingNumber = memo(function SlidingNumber({
  value,
  padStart = false,
  decimalSeparator = ".",
  maxDecimalPlaces = 2,
}: SlidingNumberProps) {
  const absValue = Math.abs(value);

  const { integerDigits, integerPlaces, integerValue, truncatedDecimalPart } =
    useMemo(() => {
      const [integerPart, decimalPart] = absValue.toString().split(".");
      const parsedIntegerValue = parseInt(integerPart, 10);
      const paddedInteger =
        padStart && parsedIntegerValue < 10 ? `0${integerPart}` : integerPart;
      const digits = paddedInteger.split("");
      const places = digits.map((_, i) => Math.pow(10, digits.length - i - 1));

      const truncated =
        maxDecimalPlaces > 0
          ? (decimalPart || "")
              .slice(0, maxDecimalPlaces)
              .padEnd(maxDecimalPlaces, "0")
          : decimalPart;

      return {
        integerDigits: digits,
        integerPlaces: places,
        integerValue: parsedIntegerValue,
        truncatedDecimalPart: truncated,
      };
    }, [absValue, maxDecimalPlaces, padStart]);

  const decimalValue = useMemo(() => {
    if (!truncatedDecimalPart) return 0;
    return parseInt(truncatedDecimalPart, 10);
  }, [truncatedDecimalPart]);

  return (
    <div className="flex items-center tabular-nums">
      {value < 0 && "-"}
      {integerDigits.map((_, index) => {
        const remainingDigits = integerDigits.length - index - 1;
        const shouldAddComma = remainingDigits > 0 && remainingDigits % 3 === 0;

        return (
          <div key={`digit-group-${index}`} className="flex items-center">
            <Digit
              key={`pos-${integerPlaces[index]}`}
              value={integerValue}
              place={integerPlaces[index]}
            />
            {shouldAddComma && <span>,</span>}
          </div>
        );
      })}
      {truncatedDecimalPart && (
        <>
          <span>{decimalSeparator}</span>
          {truncatedDecimalPart.split("").map((_, index) => (
            <Digit
              key={`decimal-${index}`}
              value={decimalValue}
              place={Math.pow(10, truncatedDecimalPart.length - index - 1)}
            />
          ))}
        </>
      )}
    </div>
  );
});

export { SlidingNumber };
