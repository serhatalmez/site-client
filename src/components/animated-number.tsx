"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";

import { commafy } from "@/utils/commafy";

export default function AnimatedNumber({
  value,
  formatter = commafy,
  animate = true,
  showCoins = false,
}: {
  value: number | null;
  formatter?: ((value: number) => string) | false;
  animate?: boolean;
  showCoins?: boolean;
}) {
  const [display, setDisplay] = useState(formatter ? formatter(0) : "0");
  const raf = useRef(0);

  useEffect(() => {
    if (value == null) return;

    if (!animate) {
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
    const duration = Math.max(
      200,
      Math.log10(Math.max(Math.abs(target - from), 0.001)) * 300,
    );

    const step = (now: number) => {
      const elapsed = now - start;
      const t = Math.min(elapsed / duration, 1);
      const eased = t * (2 - t);

      const current = from + (target - from) * eased;
      setDisplay(formatter ? formatter(current) : current.toString());

      if (t < 1) raf.current = requestAnimationFrame(step);
    };

    raf.current = requestAnimationFrame(step);
    return () => cancelAnimationFrame(raf.current);
  }, [value, formatter]);

  return (
    <div className="mx-1 inline-flex items-center justify-start gap-0.5 text-xs font-semibold tabular-nums">
      {showCoins && (
        <Image
          src="/icons/coin.svg"
          alt=""
          className="size-3 shrink-0 md:size-3.5"
          width={14}
          height={14}
        />
      )}
      {display}
    </div>
  );
}
