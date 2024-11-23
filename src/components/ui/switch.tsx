import * as SwitchPrimitives from "@radix-ui/react-switch";
import * as React from "react";

import { cn } from "@/lib/utils";

const Switch = React.forwardRef<
  React.ElementRef<typeof SwitchPrimitives.Root>,
  React.ComponentPropsWithoutRef<typeof SwitchPrimitives.Root>
>(({ className, ...props }, ref) => (
  <SwitchPrimitives.Root
    className={cn(
      "peer inline-flex h-5 w-[41px] shrink-0 cursor-pointer items-center rounded-md transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background disabled:cursor-not-allowed disabled:opacity-50 bg-gradient-to-b from-gray-secondary to-dark-secondary border border-gray-t/10 data-[state=checked]:bg-gold-main data-[state=unchecked]:bg-[#171717]",
      className,
    )}
    {...props}
    ref={ref}
  >
    <SwitchPrimitives.Thumb
      className={cn(
        "pointer-events-none block h-4 w-4 rounded-[3px] bg-gradient-to-t from-gray-secondary to-dark-secondary/50 border border-gray-t/10  backdrop-blur-[2px] transition-transform data-[state=checked]:translate-x-[22px] data-[state=checked]:border-primary/40 data-[state=checked]:bg-primary/50 data-[state=unchecked]:translate-x-[1px] duration-300 ease-in-out",
      )}
    />
  </SwitchPrimitives.Root>
));
Switch.displayName = SwitchPrimitives.Root.displayName;

export { Switch };
