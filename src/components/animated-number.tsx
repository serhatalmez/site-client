"use client";

import { motion, useSpring, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

import { commafy } from "@/utils/commafy";

export default function AnimatedNumber({
  value,
  formatter = commafy,
}: {
  value: number;
  formatter?: ((value: number) => string) | false;
}) {
  const [displayValue, setDisplayValue] = useState(0);

  const spring = useSpring(displayValue, {
    mass: 0.8,
    stiffness: 75,
    damping: 15,
  });

  const display = useTransform(spring, (current) =>
    formatter ? formatter(current) : current.toFixed(0),
  );

  useEffect(() => {
    spring.set(value);
  }, [spring, value]);

  useEffect(() => {
    const interval = setInterval(() => {
      setDisplayValue(value);
    }, 50);

    return () => clearInterval(interval);
  }, [value]);

  return (
    <motion.span className="inline-block tabular-nums">{display}</motion.span>
  );
}
