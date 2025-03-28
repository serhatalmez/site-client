import * as SwitchPrimitives from "@radix-ui/react-switch";
import { cva, type VariantProps } from "class-variance-authority";
import * as React from "react";

import { Icons } from "@/constants/icons";
import { cn } from "@/lib/utils";

const switchVariants = cva(
  "peer inline-flex shrink-0 cursor-pointer items-center rounded bg-gray-secondary shadow-gray transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-main focus-visible:ring-ring focus-visible:ring-offset-1 disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      size: {
        default: "h-8 w-16",
        sm: "h-6 w-9",
        lg: "h-10 w-20",
      },
    },
    defaultVariants: {
      size: "default",
    },
  },
);

const thumbVariants = cva(
  "pointer-events-none ml-0.5 flex items-center justify-center rounded bg-foreground text-foreground shadow-inner transition-all duration-300 ease-in-out data-[state=checked]:bg-gold-main data-[state=checked]:text-black/80",
  {
    variants: {
      size: {
        default:
          "size-[1.6rem] data-[state=checked]:translate-x-[28px] data-[state=unchecked]:translate-x-px",
        sm: "size-5 data-[state=checked]:translate-x-[11px] data-[state=unchecked]:translate-x-px",
        lg: "size-8 data-[state=checked]:translate-x-[35px] data-[state=unchecked]:translate-x-px",
      },
    },
    defaultVariants: {
      size: "default",
    },
  },
);

interface SwitchProps
  extends React.ComponentPropsWithoutRef<typeof SwitchPrimitives.Root>,
    VariantProps<typeof switchVariants> {
  logo?: boolean;
}

const Switch = React.forwardRef<
  React.ElementRef<typeof SwitchPrimitives.Root>,
  SwitchProps
>(({ className, logo, size, ...props }, ref) => (
  <SwitchPrimitives.Root
    className={cn(switchVariants({ size, className }))}
    {...props}
    ref={ref}
  >
    <SwitchPrimitives.Thumb className={cn(thumbVariants({ size }))}>
      {logo && <Icons.Logo />}
    </SwitchPrimitives.Thumb>
  </SwitchPrimitives.Root>
));
Switch.displayName = SwitchPrimitives.Root.displayName;

export { Switch, switchVariants };
