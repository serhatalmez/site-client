"use client";

import { Slot } from "@radix-ui/react-slot";
import { cva, type VariantProps } from "class-variance-authority";
import { Loader2 } from "lucide-react";
import Link from "next/link";
import * as React from "react";

import { cn } from "@/lib/utils";
import { useAppStore } from "@/features/app/store";
import { useShallow } from "zustand/react/shallow";
import { useRouter } from "next/navigation";

const buttonVariants = cva(
  "z-10 inline-flex items-center justify-center text-sm gap-2 whitespace-nowrap rounded-lg font-semibold ring-offset-background transition-colors duration-200 ease-out focus-visible:outline-none disabled:pointer-events-none disabled:text-opacity-50 [&_svg]:pointer-events-none [&_svg]:size-3.5 [&_svg]:shrink-0 disabled:cursor-not-allowe disabled:brightness-75",
  {
    variants: {
      variant: {
        default: "bg-primary text-black hover:bg-primary-hover",
        flat: "bg-primary text-black hover:bg-yellow-1",
        white: "bg-light-1 text-dark-3 hover:bg-[#E6E6E6]",
        brokenWhite: "bg-primary-hover text-black hover:bg-primary",
        green:
          "bg-green-5 text-black hover:bg-[#26FF80] disabled:text-light-5 shadow-[inset_0_2px_0px_rgba(255,255,255,0.25)]",
        red: "bg-red-2 text-light-1 hover:bg-red-1",
        secondary: "bg-dark-1 text-light-3 hover:bg-light-5",
        inputSecondary: "bg-dark-2 text-light-1  hover:bg-dark-3",
        ghost: "text-light-4 bg-transparent hover:text-light-1",
        ghostLight: "bg-transparent text-light-3 hover:bg-light-4",
        toggleDisabled: "bg-dark-2 text-light-4 hover:text-yellow-1",
        toggleEnabled: "bg-yellow-4 text-primary hover:text-yellow-1",
        dark: "bg-dark-2 text-light-4 hover:bg-dark-1",
        grayNew: "bg-[#242b32] text-[#929EB7] hover:bg-[#2c333b]",
        darkNew: "bg-dark-4 text-light-3 hover:bg-dark-1",
        secondaryNew: "text-light-3 bg-dark-2 hover:bg-dark-1",
        select:
          "border border-transparent bg-dark-4 text-light-1 hover:border-dark-1 focus:border-dark-1",
        link: "text-light-4 !size-auto bg-transparent !p-0 underline-offset-4 hover:text-light-1",
        gray: "bg-transparent text-light-4 hover:bg-light-4 hover:text-light-3 data-[active=true]:bg-light-4 data-[active=true]:text-light-3",
      },
      size: {
        default: "h-10 px-4 py-2.5",
        xs: "h-8 px-3 text-xs [&_svg]:size-3 gap-1.5",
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
  extends
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    VariantProps<typeof buttonVariants> {
  asChild?: boolean;
  loading?: boolean;
  href?: string;
  needsAuth?: boolean;
}

const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant,
      size,
      asChild = false,
      disabled = false,
      loading = false,
      href,
      needsAuth = false,
      ...props
    },
    ref,
  ) => {
    const { me } = useAppStore(useShallow((state) => ({ me: state.me })));
    const router = useRouter();

    const isDisabled = loading || disabled;

    // If href is provided, use Link component
    if (href && !isDisabled) {
      return (
        <Link
          href={href}
          className={cn(
            buttonVariants({
              variant,
              size,
              className,
            }),
          )}
          onClick={(e) => {
            if (needsAuth && !me) {
              e.preventDefault();

              router.push("?m=sso_modal"); // Redirect to login page with modal query
            }
          }}
        >
          {loading && <Loader2 className="mr-2 size-4 animate-spin" />}
          {props.children}
        </Link>
      );
    }

    const Comp = asChild ? Slot : "button";

    return (
      <Comp
        className={cn(
          buttonVariants({
            variant,
            size,
            className,
          }),
        )}
        ref={ref}
        disabled={isDisabled || loading}
        {...props}
        onClick={(e) => {
          if (needsAuth && !me) {
            e.preventDefault();
            router.push("?m=sso_modal"); // Redirect to login page with modal query
          } else {
            props.onClick?.(e);
          }
        }}
      >
        {props.children}
      </Comp>
    );
  },
);
Button.displayName = "Button";

export { Button, buttonVariants };
