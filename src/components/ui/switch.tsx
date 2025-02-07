import * as SwitchPrimitives from "@radix-ui/react-switch";
import * as React from "react";

import { Icons } from "@/constants/icons";
import { cn } from "@/lib/utils";

const Switch = React.forwardRef<
  React.ElementRef<typeof SwitchPrimitives.Root>,
  React.ComponentPropsWithoutRef<typeof SwitchPrimitives.Root> & {
    logo?: boolean;
  }
>(({ className, logo, ...props }, ref) => (
  <SwitchPrimitives.Root
    className={cn(
      "peer inline-flex h-8 w-[60px] shrink-0 cursor-pointer items-center rounded  bg-gray-secondary shadow-gray transition-colors focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-ring focus-visible:ring-offset-1 focus-visible:ring-gold-main disabled:cursor-not-allowed disabled:opacity-50",
      className,
    )}
    {...props}
    ref={ref}
  >
    <SwitchPrimitives.Thumb className="pointer-events-none ml-0.5 flex size-[1.6rem] items-center justify-center rounded bg-gray-main text-foreground shadow-inner transition-all duration-300 ease-in-out data-[state=checked]:translate-x-[28px] data-[state=unchecked]:translate-x-px data-[state=checked]:bg-gold-main data-[state=checked]:text-black/80">
      {logo && <Icons.Logo />}
    </SwitchPrimitives.Thumb>
  </SwitchPrimitives.Root>
));
Switch.displayName = SwitchPrimitives.Root.displayName;

export { Switch };
