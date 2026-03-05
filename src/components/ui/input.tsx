import type { VariantProps } from "class-variance-authority";
import { cva } from "class-variance-authority";
import * as React from "react";

import { cn } from "@/lib/utils";

const inputVariants = cva(
  "flex h-9 w-full rounded-lg px-4 py-3 text-sm font-semibold text-light-1 transition file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:font-medium placeholder:text-light-4 focus-visible:border-transparent focus-visible:outline-hidden disabled:cursor-not-allowed disabled:text-opacity-50",
  {
    variants: {
      variant: {
        default:
          "border border-transparent bg-dark-4 hover:border-dark-1 focus-visible:border-dark-1 disabled:border-transparent disabled:bg-dark-3",
        secondary: "bg-dark-1 text-light-1 placeholder:text-light-4",
        transparent: "bg-transparent shadow-none",
        tertiary: "bg-dark-2 text-light-1 placeholder:text-light-5",
      },
      inputSize: {
        default: "h-8",
        sm: "h-7",
        lg: "h-10",
        xl: "h-12",
      },
      hasIcon: {
        true: "pl-11",
        false: "",
      },
    },
    defaultVariants: {
      variant: "default",
      inputSize: "default",
      hasIcon: false,
    },
  },
);

export interface InputProps
  extends
    React.InputHTMLAttributes<HTMLInputElement>,
    VariantProps<typeof inputVariants> {
  icon?: React.FC<React.SVGProps<SVGSVGElement>>;
  error?: string | React.ReactNode;
  iconClassName?: string;
  right?: React.ReactNode;
  label?: string;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      variant,
      inputSize,
      type,
      icon: Icon,
      iconClassName,
      right,
      label,
      ...props
    },
    ref,
  ) => {
    // Determine if we have an icon
    const hasIcon = !!Icon;

    return (
      <div className="w-full">
        {label && (
          <label className="mb-1 block text-sm font-medium text-light-3">
            {label}
          </label>
        )}
        <div className="relative w-full">
          {Icon && (
            <span
              className={cn(
                "absolute left-4 top-1/2 -translate-y-1/2 text-light-4 ",
                iconClassName,
              )}
            >
              <Icon className="size-3.5" />
            </span>
          )}
          {right && (
            <div className="absolute right-3 top-1/2 -translate-y-1/2 text-light-4">
              {right}
            </div>
          )}
          <input
            type={type}
            className={cn(
              inputVariants({
                variant,
                inputSize,
                hasIcon,
                className,
              }),
              ...(props.error ? "border-red-2" : ""),
            )}
            ref={ref}
            {...props}
          />
          {props.error && (
            <>
              {typeof props.error === "string" ? (
                <div className="absolute left-0 top-full mt-1 text-xs text-red-2">
                  {props.error}
                </div>
              ) : (
                props.error
              )}
            </>
          )}
        </div>
      </div>
    );
  },
);

Input.displayName = "Input";

export { Input };

