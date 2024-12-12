import { commafy } from "@/utils/commafy";

import AnimatedNumber from "./animated-number";

const BetAnimatedNumber = ({ value }: BetAnimatedNumberProps) => {
  return <AnimatedNumber value={value} />;
};

interface BetAnimatedNumberProps {
  value: number;
}

export { BetAnimatedNumber };
