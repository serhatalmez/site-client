import "@/components/BetAnimatedNumber/BetAnimatedNumber.scss";

import { commafy } from "@/utils/commafy";

const BetAnimatedNumber = ({ value }: BetAnimatedNumberProps) => {
  return <em>{commafy(value)}</em>;
};

interface BetAnimatedNumberProps {
  value: number;
}

export { BetAnimatedNumber };
