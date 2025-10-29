"use client";

import * as SliderPrimitive from "@radix-ui/react-slider";
import * as React from "react";

import { cn } from "@/lib/utils";

type Segment = {
  from: number;
  to: number;
  color?: string;
  className?: string;
};

type SliderProps = React.ComponentProps<typeof SliderPrimitive.Root> & {
  variant?: "percent" | "number";
  segments?: Segment[];
  minGap?: number;
};

function RangeSlider({
  className,
  defaultValue,
  value,
  min: minProp,
  max: maxProp,
  variant = "number",
  segments,
  minGap,
  ...props
}: SliderProps) {
  const min = minProp ?? (variant === "percent" ? 0 : 0);
  const max = maxProp ?? (variant === "percent" ? 100 : 100);

  const computedMinStepsBetweenThumbs = React.useMemo(() => {
    if (minGap == null) return props.minStepsBetweenThumbs;
    const step =
      typeof props.step === "number" && props.step > 0 ? props.step : 1;
    return Math.max(0, Math.ceil(minGap / step));
  }, [minGap, props.minStepsBetweenThumbs, props.step]);

  const _values = React.useMemo(
    () =>
      Array.isArray(value)
        ? value
        : Array.isArray(defaultValue)
          ? defaultValue
          : [min, max],
    [value, defaultValue, min, max],
  );

  const segmentSpans = React.useMemo(() => {
    if (!segments || !segments.length) {
      return [] as Array<{
        leftPct: number;
        widthPct: number;
        color?: string;
        className?: string;
      }>;
    }
    const range = Math.max(1, max - min);
    return segments
      .map((s) => {
        const from = Math.max(min, Math.min(max, s.from));
        const to = Math.max(min, Math.min(max, s.to));
        const start = Math.min(from, to);
        const end = Math.max(from, to);
        const widthPct = ((end - start) / range) * 100;
        const leftPct = ((start - min) / range) * 100;
        return { leftPct, widthPct, color: s.color, className: s.className };
      })
      .filter((s) => s.widthPct > 0);
  }, [segments, min, max]);

  return (
    <SliderPrimitive.Root
      data-slot="slider"
      defaultValue={defaultValue}
      value={value}
      min={min}
      max={max}
      className={cn(
        "relative flex w-full touch-none items-center select-none data-[disabled]:opacity-50 data-[orientation=vertical]:h-full data-[orientation=vertical]:min-h-44 data-[orientation=vertical]:w-auto data-[orientation=vertical]:flex-col",
        className,
      )}
      {...props}
      minStepsBetweenThumbs={computedMinStepsBetweenThumbs}
    >
      <SliderPrimitive.Track
        data-slot="slider-track"
        className={cn(
          "bg-muted relative grow overflow-hidden rounded-full data-[orientation=horizontal]:h-1.5 data-[orientation=horizontal]:w-full data-[orientation=vertical]:h-full data-[orientation=vertical]:w-1.5",
        )}
      >
        {segmentSpans.length > 0 && (
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 z-0 opacity-50"
          >
            {segmentSpans.map((seg, idx) => (
              <div
                key={idx}
                className={cn("absolute top-0 bottom-0", seg.className)}
                style={{
                  left: `${seg.leftPct}%`,
                  width: `${seg.widthPct}%`,
                  backgroundColor: seg.color,
                }}
              />
            ))}
          </div>
        )}
        <SliderPrimitive.Range
          data-slot="slider-range"
          className={cn(
            " bg-primary absolute data-[orientation=horizontal]:h-full data-[orientation=vertical]:w-full",
            segments && segments.length > 0 ? " mix-blend-overlay" : "",
          )}
        />
      </SliderPrimitive.Track>
      {Array.from({ length: _values.length }, (_, index) => (
        <SliderPrimitive.Thumb
          data-slot="slider-thumb"
          key={index}
          className="focus-visible:outline-hidden block size-4 shrink-0 rounded-full border border-primary bg-white shadow-sm ring-ring/50 transition-[color,box-shadow] hover:ring-4 focus-visible:ring-4 disabled:pointer-events-none disabled:opacity-50"
        />
      ))}
    </SliderPrimitive.Root>
  );
}

export { RangeSlider };
