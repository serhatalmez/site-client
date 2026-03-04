"use client";

import { useEffect, useRef, useState } from "react";

import Coin from "@/icons/coin.svg";
import { cn } from "@/lib/utils";
import { commafy } from "@/utils/commafy";

export default function AnimatedNumber({
  value,
  formatter = commafy,
  animate = true,
  animateOnIncrease = false,
  duration,
  showCoins = false,
  className = "",
  staticOnInitial = false,
}: {
  value: number | null;
  formatter?: ((value: number) => string) | false;
  animate?: boolean;
  duration?: number;
  showCoins?: boolean;
  className?: string;
  staticOnInitial?: boolean;
  animateOnIncrease?: boolean;
}) {
  const [display, setDisplay] = useState(formatter ? formatter(0) : "0");
  const raf = useRef(0);

  const isInitialRef = useRef(true);

  useEffect(() => {
    if (value == null) return;

    const numericDisplay = parseFloat(display.replace(/,/g, "") || "0");

    if (
      !animate ||
      (staticOnInitial && isInitialRef.current) ||
      (animateOnIncrease && value <= numericDisplay)
    ) {
      isInitialRef.current = false;
      setDisplay(formatter ? formatter(value) : value.toString());
      return;
    }

    let from = 0;
    if (formatter) {
      const parsed = parseFloat(display.replace(/,/g, ""));
      if (!isNaN(parsed)) from = parsed;
    } else {
      from = parseFloat(display);
    }

    const start = performance.now();
    const target = value;
    const calculatedDuration = duration
      ? duration
      : Math.max(
          200,
          Math.log10(Math.max(Math.abs(target - from), 0.001)) * 300,
        );

    const step = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / calculatedDuration, 1);
      const eased = t * (2 - t);

      const current = from + (target - from) * eased;
      setDisplay(formatter ? formatter(current) : current.toString());

      if (t < 1) raf.current = requestAnimationFrame(step);
    };

    raf.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf.current);
  }, [value, formatter]);

  return (
    <div
      className={cn(
        "inline-flex items-center gap-1.5 justify-start text-xs font-semibold tabular-nums",
        className,
        showCoins && "mx-1",
      )}
    >
      {showCoins && <Coin className="size-3!" />}
      {display}
    </div>
  );
}
