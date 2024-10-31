import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "transation rounded-site inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm font-medium ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default: "bg-gold-main text-primary-foreground hover:bg-gold-main/90 z-10 relative",
        sprite: "bg-gold-stripe text-primary-foreground z-10 relative",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline:
          "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary:
          "bg-gray-secondary text-gray-t hover:bg-gray-secondary/80 border-[1px] border-gray-b",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
      },
      size: {
        default: "h-10 px-2 py-2",
        sm: "h-9 px-3",
        lg: "h-11 px-8",
        icon: "h-10 w-10 aspect-square",
        gradient: "h-8 px-4 py-2",
      },
      shadows: {
        none: "",
        // under box shadow gold
        default: "shadow-gold",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  }
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
  VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  shadow?: boolean;
  gradientBorder?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  ({ className, variant, size, asChild = false, shadow, gradientBorder, ...props }, ref) => {
    const Comp = asChild ? Slot : "button";
    return (
      <>
        {!gradientBorder ? (
          <Comp
            className={cn(
              buttonVariants({
                variant,
                size,
                className,
                shadows: shadow ? "default" : "none",
              })
            )}
            ref={ref}
            {...props}
          />
        ) : (
          <div className="relative inline-block p-[2px] bg-gradient-to-b from-[#FBE4AC] to-gold-main rounded-site shadow-gold hover:shadow-none transition-shadow">
            <Comp
              className={cn(
                buttonVariants({
                  variant: "sprite",
                  className,
                  size: gradientBorder ? "gradient" : size,
                  // shadows: shadow ? "default" : "none",
                })
              )}
              ref={ref}
              {...props}
            />
            {/* <div className="absolute inset-0 " /> */}
          </div>
        )}
      </>
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
