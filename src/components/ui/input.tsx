import type { VariantProps } from "class-variance-authority";
import { cva } from "class-variance-authority";
import * as React from "react";

import { cn } from "@/lib/utils";

const inputVariants = cva(
  "flex h-9 w-full rounded px-4 py-3 text-sm font-medium text-light-2 transition file:border-0 file:bg-transparent file:text-sm file:font-medium file:text-foreground placeholder:font-medium placeholder:text-light-5 focus-visible:border-transparent focus-visible:outline-none disabled:cursor-not-allowed disabled:opacity-50",
  {
    variants: {
      variant: {
        default:
          "border border-transparent bg-dark-4 hover:border-dark-1 focus-visible:border-dark-1 disabled:border-transparent disabled:bg-dark-3",
        secondary: "bg-dark-2 text-white shadow-dark-2-box hover:bg-dark-2/90",
        transparent: "bg-transparent shadow-none",
      },
      inputSize: {
        default: "h-8",
        sm: "h-7",
        lg: "h-10",
      },
      hasIcon: {
        true: "pl-10",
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
  extends Omit<React.InputHTMLAttributes<HTMLInputElement>, "placeholder">,
    VariantProps<typeof inputVariants> {
  icon?: React.ReactNode;
  error?: string;
  iconClassName?: string;
  placeholder?: string | React.ReactNode;
}

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      variant,
      inputSize,
      type,
      icon,
      iconClassName,
      placeholder,
      ...props
    },
    ref,
  ) => {
    // Determine if we have an icon
    const hasIcon = !!icon;

    return (
      <div className="relative w-full">
        {icon && (
          <div
            className={cn(
              "absolute left-3 top-1/2 -translate-y-1/2 text-light-5",
              iconClassName,
            )}
          >
            {icon}
          </div>
        )}
        {typeof placeholder === "string" ? (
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
            placeholder={placeholder}
            {...props}
          />
        ) : (
          <div className="group relative">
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
                "peer placeholder:opacity-0",
              )}
              ref={ref}
              placeholder=" "
              {...props}
            />
            {placeholder && (
              <span className="pointer-events-none absolute left-0 top-1/2 -translate-y-1/2 text-sm font-medium text-light-4 transition-opacity peer-focus:opacity-0 peer-[&:not(:placeholder-shown)]:opacity-0">
                {placeholder}
              </span>
            )}
          </div>
        )}
        {props.error && (
          <span className="absolute left-0 top-full mt-1 text-xs text-red-2">
            {props.error}
          </span>
        )}
      </div>
    );
  },
);

Input.displayName = "Input";

export { Input };
