import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";
import * as React from "react";
import { twMerge } from "tailwind-merge";

import { cn } from "@/lib/utils";
import { useAppStore } from "@/features/app/store";
import { useShallow } from "zustand/react/shallow";
import { useModal } from "@/hooks/useModal";
import { EModalType } from "@/features/modal/types";

const buttonVariants = cva(
  "inline-flex items-center justify-center gap-2 whitespace-nowrap rounded text-sm font-medium ring-offset-background  focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-gold-main focus-visible:ring-offset-2 active:shadow-none disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "relative z-10 bg-gold-main text-black shadow-gold hover:bg-gold-main/90",
        deposit:
          "relative z-10 bg-deposit-green text-black shadow-deposit-button hover:bg-deposit-green/80 active:shadow-deposit-reverse",
        sprite:
          "relative z-10 bg-gold-stripe text-black shadow-gold active:shadow-gold-reverse",
        dark: "bg-dark-secondary text-foreground shadow-dark-secondary-box hover:bg-dark-secondary/80 hover:fill-white hover:text-white",
        outline: "border border-input bg-background !text-foreground",
        secondary:
          "bg-gray-secondary text-foreground hover:bg-[#1e212b] hover:fill-gold-main hover:text-gold-main",
        ghost: "bg-transparent text-foreground  hover:text-gold-main",
        gold: "border-2 border-[#FFD780] bg-gold-card text-black transition-shadow",
        red: "border-2 border-white bg-white-card text-black transition-shadow",
        black:
          "border-2 border-white/80 bg-dark-secondary text-white transition-shadow",
        skeleton:
          "!animate-pulse !border-none !bg-skeleton-gray text-skeleton-gray !shadow-none",
      },
      size: {
        default: "h-10 p-2",
        sm: "h-9 px-3",
        md: "h-10 px-4",
        lg: "h-10 px-8",
        icon: "aspect-square h-10",
        "sm-icon": "aspect-square h-9 text-sm",
        "xs-icon": "aspect-square h-6 text-sm",
        gradient: "h-8 px-4 py-2",
      },
      shadows: {
        default: "",
        secondary: "shadow-gray active:shadow-gray-reverse",
        gold: "shadow-gold active:shadow-gold-reverse",
        "gold-card": "shadow-gold-card",
        "white-card": "shadow-white-card",
        "dark-card": "shadow-dark-card",
        "bait-card": "shadow-bait-card",
        none: "!shadow-none",
        deposit: "shadow-deposit-button active:shadow-deposit-reverse",
      },
    },
    defaultVariants: {
      variant: "default",
      size: "default",
    },
  },
);

export interface ButtonProps
  extends React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  loading?: boolean;
  requiresAuth?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      shadows,
      loading,
      disabled,
      requiresAuth,
      ...props
    },
    ref,
  ) => {
    const Comp = asChild ? Slot : "button";
    disabled = loading || disabled;
    const isIcon = size === "icon" || size === "sm-icon" || size === "xs-icon";
    const { me } = useAppStore(useShallow((state) => ({ me: state.me })));
    const ssoModal = useModal(EModalType.SSO_MODAL);
    return (
      <Comp
        className={cn(
          buttonVariants({
            variant,
            size,
            shadows:
              shadows || variant === "secondary" ? "secondary" : "default",
            className,
          }),
          "",
          variant !== "ghost" && " active:translate-y-0.5",
        )}
        ref={ref}
        {...props}
        disabled={disabled}
        {...(props.onClick && {
          onClick: (e) => {
            if (disabled) {
              e.preventDefault();
              e.stopPropagation();
            }
            if (props.onClick) {
              if (requiresAuth && !me) {
                e.preventDefault();
                e.stopPropagation();
                ssoModal.openModal();
              } else {
                props.onClick(e);
              }
                
            }
          },
        })}
      >
        <div className="flex items-center justify-center gap-2 size-full">
          {loading && (
            <Loader2
              className={twMerge(
                "size-3 animate-spin",
                variant === "gold" || !variant || variant === "default"
                  ? "text-black"
                  : "text-white",
              )}
            />
          )}
          {loading && isIcon ? null : props.children}
        </div>
      </Comp>
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
