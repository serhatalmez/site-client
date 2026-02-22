import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import Coin from "@/icons/coin.svg";
import { SlidingNumber } from "./sliding-number";
import { commafy } from "@/utils/commafy";

const coinDisplayerVariants = cva(
  "inline-flex items-center gap-2 font-bold text-white",
  {
    variants: {
      size: {
        sm: "text-xs [&_svg]:size-2.5 gap-1.5",
        md: "text-sm [&_svg]:size-3.5",
        lg: "text-base [&_svg]:size-4",
        xl: "text-lg [&_svg]:size-[18px] gap-2.5",
        "3xl": "text-4xl [&_svg]:size-6.5 gap-3",
      },
    },
    defaultVariants: {
      size: "md",
    },
  },
);

export interface CoinDisplayerProps extends VariantProps<
  typeof coinDisplayerVariants
> {
  amount: number;
  discountedAmount?: number;
  className?: string;
  animate?: boolean;
  customIcon?: React.FC<React.SVGProps<SVGSVGElement>>;
  showCoin?: boolean;
}

export function CoinDisplayer({
  amount,
  discountedAmount,
  size,
  className,
  animate = false,
  showCoin = true,
  customIcon: CustomIcon,
  ...props
}: CoinDisplayerProps) {
  return (
    <span className={cn(coinDisplayerVariants({ size }), className)} {...props}>
      {showCoin && (CustomIcon ? <CustomIcon /> : <Coin />)}
      {animate ? (
        <SlidingNumber value={amount} maxDecimalPlaces={2} />
      ) : (
        <span className="tabular-nums">{commafy(amount)}</span>
      )}
    </span>
  );
}
