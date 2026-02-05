import { Trans } from "@lingui/react/macro";

import type { CaseWithSkinsInterface } from "@/features/battles/types";
import { RISK_OPTIONS } from "@/features/battles/constants";

export default function filterCases(
  cases: CaseWithSkinsInterface[],
  nameFilter: string,
  riskFilter: string,
  priceRange: number,
  sortOrder: number,
) {
  const PRICE_RANGES = [
    { label: <Trans id="cases.filter_ALL">All</Trans>, min: null, max: null },
    { label: "500.00+", min: 500, max: null },
    { label: "250.00 - 500.00", min: 250, max: 500 },
    { label: "100.00 - 250.00", min: 100, max: 250 },
    { label: "25.00 - 100.00", min: 25, max: 100 },
    { label: "10.00 - 25.00", min: 10, max: 25 },
    { label: "5.00 - 10.00", min: 5, max: 10 },
    { label: "0.50 - 5.00", min: 0.5, max: 5 },
  ] as const;

  const { min, max } = PRICE_RANGES[priceRange];
  const nameLower = nameFilter.toLowerCase();

  return cases
    .filter((crate) => {
      if (nameFilter && !crate.name.toLowerCase().includes(nameLower))
        return false;

      const risk = RISK_OPTIONS[riskFilter as keyof typeof RISK_OPTIONS];

      if (
        riskFilter &&
        !(
          crate.volatility >= risk.additionalData.min &&
          crate.volatility <= risk.additionalData.max
        )
      )
        return false;

      if (min !== null && crate.price < min) return false;
      if (max !== null && crate.price > max) return false;
      return true;
    })
    .sort((a, b) => (sortOrder === 0 ? a.price - b.price : b.price - a.price));
}
