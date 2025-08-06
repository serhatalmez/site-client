import { Trans } from "@lingui/react/macro";

import type { CaseWithSkinsInterface } from "@/features/battles/types";

export default function filterCases(
  cases: CaseWithSkinsInterface[],
  nameFilter: string,
  tagFilter: string,
  priceRange: number,
  sortOrder: number,
) {
  const PRICE_RANGES = [
    { label: <Trans id="cases.filter_ALL">"All"</Trans>, min: null, max: null },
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
    .filter((skin) => {
      if (nameFilter && !skin.name.toLowerCase().includes(nameLower))
        return false;
      if (
        tagFilter &&
        !skin.tags.some((tag) =>
          tag.toLowerCase().includes(tagFilter.toLowerCase()),
        )
      )
        return false;
      if (min !== null && skin.price < min) return false;
      if (max !== null && skin.price > max) return false;
      return true;
    })
    .sort((a, b) => (sortOrder === 0 ? a.price - b.price : b.price - a.price));
}
