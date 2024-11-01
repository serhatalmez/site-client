import * as React from "react";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";
import { twMerge } from "tailwind-merge";

const dividerVariants = cva(
  "flex items-center justify-center relative h-full gap-1",
  {
    variants: {
      size: {
        default:
          "[&>div:nth-child(1)]:py-3 [&>div:nth-child(2)]:py-4 [&>div:nth-child(3)]:py-3",
        sm: "[&>div:nth-child(1)]:py-2 [&>div:nth-child(2)]:py-3 [&>div:nth-child(3)]:py-2",
        lg: "[&>div:nth-child(1)]:py-4 [&>div:nth-child(2)]:py-5 [&>div:nth-child(3)]:py-4",
        one: "[&>div:nth-child(1)]:py-3 [&>div:nth-child(2)]:hidden [&>div:nth-child(3)]:hidden",
      },
    },
    defaultVariants: {
      size: "default",
    },
  }
);

export interface DividerProps
  extends React.ButtonHTMLAttributes<HTMLDivElement>,
    VariantProps<typeof dividerVariants> {}

const Divider = React.forwardRef<HTMLDivElement, DividerProps>(
  ({ className, size, ...props }, ref) => {
    return (
      <div
        className={cn(
          dividerVariants({
            size,
            className,
          })
        )}
        ref={ref}
        {...props}
      >
        <div className="w-[2px] bg-gray-17" />
        <div className="w-[2px] bg-gray-21" />
        <div className="w-[2px] bg-gray-17" />
      </div>
    );
  }
);
Divider.displayName = "Divider";

export { Divider };
