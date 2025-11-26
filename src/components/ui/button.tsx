import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";
import * as React from "react";
import { useShallow } from "zustand/react/shallow";

import type { SoundKey } from "@/features/app/constants/sounds";
import { useDeviceSize } from "@/features/app/hooks/useMobile";
import { useAppStore } from "@/features/app/store";
import { EModalType } from "@/features/modal/types";
import { soundManager } from "@/features/sound/sound-manager";
import { useModal } from "@/hooks/useModal";
import { cn } from "@/lib/utils";

const buttonVariants = cva(
  "z-10 inline-flex items-center justify-center gap-2 whitespace-nowrap rounded-lg text-sm font-semibold ring-offset-background transition-colors duration-200 ease-out focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-yellow-2 focus-visible:ring-offset-2  disabled:pointer-events-none disabled:opacity-50 [&_svg]:pointer-events-none [&_svg]:size-4 [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        default:
          "bg-yellow-2 text-black shadow-buttons-primary-default hover:bg-yellow-1 hover:shadow-buttons-primary-hover active:translate-y-0.5 active:shadow-buttons-primary-active",
        flat: "bg-yellow-2 text-black hover:bg-yellow-1",
        green:
          "bg-green-2 text-black shadow-buttons-green-default hover:bg-green-1 hover:shadow-buttons-green-hover active:translate-y-0.5 active:shadow-buttons-green-active",
        red: "active:shadow-buttons-red-active bg-red-2 text-light-1 shadow-buttons-red-default hover:bg-red-1 hover:shadow-buttons-red-hover active:translate-y-0.5",
        secondary: "bg-dark-1 text-light-4 hover:bg-light-5",
        inputSecondary: "bg-dark-2 text-light-1  hover:bg-dark-3",
        ghost: "bg-transparent text-light-4 hover:bg-light-5",
        ghostLight: "bg-transparent text-light-2 hover:bg-light-4",
        toggleDisabled: "bg-transparent text-light-4 hover:text-yellow-1",
        toggleEnabled: "bg-yellow-4 text-yellow-2 hover:text-yellow-1",
        dark: "bg-dark-2 text-white hover:bg-dark-3",
        select:
          "border border-transparent bg-dark-4 text-light-1 hover:border-dark-1 focus:border-dark-1",
        link: "!size-auto bg-transparent !p-0 text-light-4 underline-offset-4 hover:text-yellow-1",
        gray: "bg-transparent text-light-4 hover:bg-light-4 hover:text-light-2 data-[active=true]:bg-light-4 data-[active=true]:text-light-2",
      },
      size: {
        default: "h-10 px-4",
        xs: "h-8 p-3 text-xs",
        sm: "h-8 px-3 py-2 text-sm",
        md: "h-10 px-4",
        lg: "h-10 px-8",
        icon: "size-10 p-0",
        "hug-sm": "h-auto px-3 py-2 text-sm",
        "md-icon": "size-9 p-0 text-sm",
        "sm-icon": "size-8 p-0 text-sm",
        "xs-icon": "size-6 p-0 text-sm",
        gradient: "h-8 px-4",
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
  mobileSize?: VariantProps<typeof buttonVariants>["size"];
  sound?: SoundKey;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      loading = false,
      disabled = false,
      requiresAuth = false,
      mobileSize,
      onClick,
      ...props
    },
    ref,
  ) => {
    const Comp = asChild ? Slot : "button";
    const isDisabled = loading || disabled;
    const isIcon = size === "icon" || size === "sm-icon" || size === "xs-icon";
    const { me } = useAppStore(useShallow((state) => ({ me: state.me })));
    const ssoModal = useModal(EModalType.SSO_MODAL);
    const { isMobile } = useDeviceSize();

    // Memoize onClick handler to avoid unnecessary re-renders
    const handleClick = React.useCallback(
      (e: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
        if (isDisabled) {
          e.preventDefault();
          e.stopPropagation();
          return;
        }

        if (requiresAuth && !me) {
          e.preventDefault();
          e.stopPropagation();
          ssoModal.openModal();
          return;
        }

        if (onClick) {
          onClick(e);
          if (props.sound) {
            soundManager.play(props.sound);
          }
        }
      },
      [isDisabled, requiresAuth, me, ssoModal, onClick, props.sound],
    );

    return (
      <Comp
        className={cn(
          buttonVariants({
            variant,
            size: mobileSize && isMobile ? mobileSize : size,
            className,
          }),
        )}
        ref={ref}
        {...props}
        disabled={isDisabled}
        onClick={onClick ? handleClick : undefined}
      >
        {loading && <Loader2 className="mr-1 size-3 animate-spin" />}
        {loading && isIcon ? null : props.children}
      </Comp>
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
