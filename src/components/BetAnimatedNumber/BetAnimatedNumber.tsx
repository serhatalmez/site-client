import "@/components/BetAnimatedNumber/BetAnimatedNumber.scss";

import { commafy } from "@/utils/commafy";

const BetAnimatedNumber = ({ value }: BetAnimatedNumberProps) => {
  return <span>{commafy(value)}</span>;
};

interface BetAnimatedNumberProps {
  value: number;
}

export { BetAnimatedNumber };
