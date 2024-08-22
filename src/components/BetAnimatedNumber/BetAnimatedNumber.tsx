import { commafy } from "@/utils/commafy";

import "@/components/BetAnimatedNumber/BetAnimatedNumber.scss";

const BetAnimatedNumber = ({ value }: BetAnimatedNumberProps) => {
  return <em>{commafy(value)}</em>;
};

interface BetAnimatedNumberProps {
  value: number;
}

export { BetAnimatedNumber };
