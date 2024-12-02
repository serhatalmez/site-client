import "@/components/LevelArea/LevelArea.scss";

import type { VariantProps } from "class-variance-authority";
import { cva } from "class-variance-authority";
import Image from "next/image";
import React from "react";

const levelAreaVariants = cva(
  "inline-flex items-center justify-center gap-1 rounded-md border border-gray-b bg-gray-secondary text-white",
  {
    variants: {
      size: {
        default: "px-2 py-0.5 text-sm",
        sm: "px-1.5 text-xs",
        sidebar: "text-md !size-10",
      },
    },
    defaultVariants: {
      size: "default",
    },
  },
);

export interface LevelAreaProps
  extends React.ButtonHTMLAttributes<HTMLDivElement>,
    VariantProps<typeof levelAreaVariants> {
  level: number;
  rank?: string;
  useRank?: boolean;
}

const LevelArea = React.forwardRef<HTMLDivElement, LevelAreaProps>(
  ({ className, size, level, rank, useRank, ...props }, ref) => {
    return (
      <div
        className={levelAreaVariants({
          size,
          className,
        })}
        ref={ref}
        {...props}
      >
        {useRank && rank && (
          <Image
            src={`/assets/v2/ICONS/${rank.toLowerCase()}.webp`}
            alt=""
            width={16}
            height={16}
          />
        )}
        {level}
      </div>
    );
  },
);

LevelArea.displayName = "LevelArea";

export { LevelArea };
