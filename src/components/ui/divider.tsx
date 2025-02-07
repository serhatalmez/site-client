import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

import { cn } from "@/lib/utils";

const dividerVariants = cva(
  "relative flex h-full items-center justify-center gap-1.5 h-[150px]",
  {
    variants: {
      size: {
        default:
          "[&>div:nth-child(1)]:py-3 [&>div:nth-child(2)]:py-4 [&>div:nth-child(3)]:py-3",
        sm: "[&>div:nth-child(1)]:py-2 [&>div:nth-child(2)]:py-3 [&>div:nth-child(3)]:py-2",
        lg: "[&>div:nth-child(1)]:py-4 [&>div:nth-child(2)]:py-5 [&>div:nth-child(3)]:py-4",
        one: "[&>div:nth-child(1)]:hidden [&>div:nth-child(2)]:py-2 [&>div:nth-child(3)]:hidden",
        "one-md":
          "[&>div:nth-child(1)]:hidden [&>div:nth-child(2)]:py-3 [&>div:nth-child(3)]:hidden",
        "one-lg":
          "[&>div:nth-child(1)]:hidden [&>div:nth-child(2)]:py-4 [&>div:nth-child(3)]:hidden",
      },
    },
    defaultVariants: {
      size: "default",
    },
  },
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
          }),
        )}
        ref={ref}
        {...props}
      >
        <div className="w-[2px] bg-[#2b2e36]" />
        <div className="w-[2px] bg-[#2b2e36]" />
        <div className="w-[2px] bg-[#2b2e36]" />
      </div>
    );
  },
);
Divider.displayName = "Divider";

export { Divider };
