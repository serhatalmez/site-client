import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

import { cn } from "@/lib/utils";

const badgeVariants = cva(
  "inline-flex items-center justify-center rounded-full font-semibold transition-colors",
  {
    variants: {
      variant: {
        green:
          " bg-[#00FF6A]/10 text-[#00FF6A] shadow-[inset_0_1px_0_0_rgba(0,255,106,0.1)]",
        orange:
          " bg-[#FF7E2D] text-[#FF8C42] shadow-[inset_0_1px_0_0_rgba(255,125,45,0.1)]",
        gray: " bg-white/10 text-light-1 shadow-[inset_0_1px_0_0_rgba(255,255,255,0.1)]",
        cyan: " bg-[#4EFFF3]/10 text-[#4EFFF3] shadow-[inset_0_1px_0_0_rgba(75,255,243,0.1)]",
        blue: "bg-[#008CFF]/10 text-[#008CFF] shadow-[inset_0_1px_0_0_rgba(0,140,255,0.1)]",
        red: "  bg-[#FF3232]/10 text-[#FF5757] shadow-[inset_0_1px_0_0_rgba(255,50,50,0.1)]",
        purple:
          "bg-[#943CFF]/10 text-[#A65DFF] shadow-[inset_0_1px_0_0_rgba(171,61,255,0.1)]",
        pink: "bg-[#FF0051]/10 text-[#FF2F71] shadow-[inset_0_1px_0_0_rgba(255,107,157,0.1)]",
        yellow:
          "bg-[#E4A50C]/10 text-[#FFC12C] shadow-[inset_0_1px_0_0_rgba(228,165,12,0.1)]",
      },
      size: {
        sm: "h-5 px-3 py-0.5 text-xs",
        md: "h-6 px-3 py-1 text-sm",
        default: "h-6 px-3 py-1.5 text-xs",
        lg: "h-9 px-5 py-2 text-base",
        xl: "h-11 px-6 py-2.5 text-lg",
        icon: "size-[22px]", // 1:1 aspect ratio
      },
    },
    defaultVariants: {
      variant: "gray",
      size: "default",
    },
  },
);

export interface BadgeProps
  extends
    React.HTMLAttributes<HTMLDivElement>,
    VariantProps<typeof badgeVariants> {}

function Badge({ className, variant, size, ...props }: BadgeProps) {
  return (
    <div
      className={cn(badgeVariants({ variant, size }), className)}
      {...props}
    />
  );
}

export { Badge, badgeVariants };
