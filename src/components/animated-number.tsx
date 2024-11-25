// animated-number.tsx

"use client";

import { motion, useSpring, useTransform } from "framer-motion";
import { useEffect, useState } from "react";

export default function AnimatedNumber({
  value,
  formatter,
}: {
  value: number;
  formatter?: (value: number) => string;
}) {
  const [displayValue, setDisplayValue] = useState(0);

  const spring = useSpring(displayValue, {
    mass: 0.8,
    stiffness: 75,
    damping: 15,
  });
  const display = useTransform(spring, (current) =>
    formatter ? formatter(current) : Math.floor(current).toLocaleString(),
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

  return <motion.span>{display}</motion.span>;
}
