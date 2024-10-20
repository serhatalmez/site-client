"use client";

import {
    KeyframeOptions,
    animate,
    useInView,
    useIsomorphicLayoutEffect,
} from "framer-motion";
import { useRef } from "react";

type AnimatedCounterProps = {
    from: number;
    to: number;
    animationOptions?: {
        duration?: number;
        ease?: string;
    };
    decimalPlaces?: number; // Optional prop to control decimal places
};

const AnimatedCounter = ({
                             from,
                             to,
                             animationOptions,
                             decimalPlaces = 2, // Default is 2 decimal places
                         }: AnimatedCounterProps) => {
    const ref = useRef<HTMLSpanElement | null>(null);
    const inView = useInView(ref, { once: true });

    useIsomorphicLayoutEffect(() => {
        const element = ref.current;

        if (!element) return;
        if (!inView) return;

        // Set initial value with the specified decimal places
        element.textContent = from.toFixed(decimalPlaces);

        // If reduced motion is enabled in system's preferences
        if (window.matchMedia("(prefers-reduced-motion)").matches) {
            element.textContent = to.toFixed(decimalPlaces);
            return;
        }

        const controls = animate(from, to, {
            duration: 10,
            ease: "easeOut",
            ...animationOptions,
            onUpdate(value) {
                element.textContent = value.toFixed(decimalPlaces); // Ensure decimal places are applied during update
            },
        });

        // Cancel on unmount
        return () => {
            controls.stop();
        };
    }, [ref, inView, from, to, decimalPlaces]);

    return <span ref={ref} />;
};

export default AnimatedCounter;
