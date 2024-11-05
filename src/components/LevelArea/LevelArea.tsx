import "@/components/LevelArea/LevelArea.scss";

import type { VariantProps } from "class-variance-authority";
import { cva } from "class-variance-authority";
import React from "react";

const levelAreaVariants = cva(
  "inline-flex items-center justify-center rounded-md border border-gray-b bg-gray-secondary text-white",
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
}

const LevelArea = React.forwardRef<HTMLDivElement, LevelAreaProps>(
  ({ className, size, level, ...props }, ref) => {
    return (
      <div
        className={levelAreaVariants({
          size,
          className,
        })}
        ref={ref}
        {...props}
      >
        {level}
      </div>
    );
  },
);

LevelArea.displayName = "LevelArea";

export { LevelArea };
