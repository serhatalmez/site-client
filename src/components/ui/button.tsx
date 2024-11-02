import * as React from "react";
import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";

import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "font-medium transition-shadow duration-200 ease-in-out rounded-md inline-flex items-center justify-center gap-2 whitespace-nowrap text-sm ring-offset-background transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0 active:shadow-none",
  {
    variants: {
      variant: {
        default:
          "bg-gold-main text-primary-foreground hover:bg-gold-main/90 z-10 relative",
        deposit:
          "bg-deposit-green text-primary-foreground hover:bg-deposit-green/90 z-10 relative",
        sprite: "bg-gold-stripe text-primary-foreground z-10 relative",
        destructive:
          "bg-destructive text-destructive-foreground hover:bg-destructive/90",
        outline:
          "border border-input bg-background hover:bg-accent hover:text-accent-foreground",
        secondary:
          "bg-gray-secondary text-gray-t hover:bg-gray-secondary/80 hover:text-white border-1 border-gray-b",
        ghost: "hover:bg-accent hover:text-accent-foreground",
        link: "text-primary underline-offset-4 hover:underline",
        gold: "bg-gold-card text-black border-2 border-[#FFD780] transition-shadow",
        red: "bg-white-card text-black border-2 border-white transition-shadow",
        black:
          "bg-[#121212] text-white border-2 border-[#1F1F1F] transition-shadow",
      },
      size: {
        default: "h-10 px-2 py-2",
        sm: "h-9 px-3",
        lg: "h-10 px-8",
        icon: "h-10 aspect-square",
        "sm-icon": "h-9 aspect-square text-sm",
        gradient: "h-8 px-4 py-2",
      },
      shadows: {
        default: "shadow-none",
        gold: "shadow-gold",
        red: "shadow-red-card",
        black: "shadow-black-card",
        deposit: "shadow-deposit",
        "gold-secondary": "shadow-gold-secondary",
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
  gradientBorder?: boolean;
  href?: string;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      gradientBorder,
      shadows,
      href,
      ...props
    },
    ref
  ) => {
    const Comp = asChild ? Slot : "button";

    return (
      <>
        <Comp
          className={cn(
            buttonVariants({
              variant,
              size,
              className,
              shadows: shadows ? shadows : "default",
            })
          )}
          ref={ref}
          {...props}
          onClick={(e) => {
            if (props.disabled) {
              e.preventDefault();
              e.stopPropagation();
            }
            if (props.onClick) {
              props.onClick(e);
            }
          }}
        />
      </>
    );
  }
);
Button.displayName = "Button";

export { Button, buttonVariants };
