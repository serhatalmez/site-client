import * as SwitchPrimitives from "@radix-ui/react-switch";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

import { cn } from "@/lib/utils";

const switchVariants = cva(
  "focus-visible:ring-ring peer inline-flex shrink-0 cursor-pointer items-center rounded-full bg-dark-1 transition-colors focus-visible:outline-hidden focus-visible:ring-1 focus-visible:ring-primary focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50 data-[state=checked]:bg-green-4",
  {
    variants: {
      size: {
        xs: "h-5 w-9",
        default: "h-6 w-11",
        sm: "h-6 w-10",
        lg: "h-10 w-20",
      },
    },
    defaultVariants: {
      size: "default",
    },
  },
);

const thumbVariants = cva(
  "pointer-events-none ml-0.5 flex items-center justify-center rounded-full bg-light-3 text-foreground shadow-switch-default transition-all duration-300 ease-in-out data-[state=checked]:bg-green-1 data-[state=checked]:text-black/80 data-[state=checked]:shadow-[0_0_6px_0_#00FF6A]",
  {
    variants: {
      size: {
        xs: "size-[14px] data-[state=checked]:translate-x-[18px] data-[state=unchecked]:translate-x-px",
        default:
          "size-[18px] data-[state=checked]:translate-x-[20px] data-[state=unchecked]:translate-x-px",
        sm: "size-[18px] data-[state=checked]:translate-x-[17px] data-[state=unchecked]:translate-x-px",
        lg: "size-8 data-[state=checked]:translate-x-[35px] data-[state=unchecked]:translate-x-px",
      },
    },
    defaultVariants: {
      size: "default",
    },
  },
);

interface SwitchProps
  extends
    React.ComponentPropsWithoutRef<typeof SwitchPrimitives.Root>,
    VariantProps<typeof switchVariants> {
  logo?: boolean;
}

const Switch = React.forwardRef<
  React.ElementRef<typeof SwitchPrimitives.Root>,
  SwitchProps
>(({ className, size, ...props }, ref) => (
  <SwitchPrimitives.Root
    className={cn(switchVariants({ size, className }))}
    {...props}
    ref={ref}
  >
    <SwitchPrimitives.Thumb
      className={cn(thumbVariants({ size }))}
    ></SwitchPrimitives.Thumb>
  </SwitchPrimitives.Root>
));
Switch.displayName = SwitchPrimitives.Root.displayName;

export { Switch, switchVariants };
