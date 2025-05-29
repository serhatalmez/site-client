import AnimatedNumber from "./animated-number";

const BetAnimatedNumber = ({ value, className }: BetAnimatedNumberProps) => {
  return <AnimatedNumber value={value} className={className} />;
};

interface BetAnimatedNumberProps {
  value: number;
  className?: string;
}

export { BetAnimatedNumber };
