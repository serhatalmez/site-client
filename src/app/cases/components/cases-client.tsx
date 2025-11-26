"use client";

import { t } from "@lingui/core/macro";
import { Trans } from "@lingui/react/macro";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { useMemo, useState } from "react";

import { Loader } from "@/components/loader";
import type { CASE_TAGS } from "@/features/battles/constants";
import { BATTLES_QUERY_KEYS, RISK_OPTIONS } from "@/features/battles/constants";
import { getCases } from "@/features/battles/domain";
import type { CaseWithSkinsInterface } from "@/features/battles/types";

import { CreationCase } from "../../battles/create/components/creation-case";
import { CasesHeader } from "./case-header";

const parsePriceRange = (range: string): [number, number] => {
  if (range === "All") return [0, Infinity];

  const [min, max] = range
    .split("-")
    .map((str) => parseFloat(str.replace(/[^0-9.]/g, "")));
  return [min || 0, max || Infinity];
};

const applySortOption = (
  a: CaseWithSkinsInterface,
  b: CaseWithSkinsInterface,
  sortOption: string,
): number => {
  switch (sortOption) {
    case "1":
      return b.price - a.price;
    case "0":
      return a.price - b.price;
    default:
      return 0;
  }
};

const CasesClient = () => {
  const [filter, setFilter] = useState<{
    searchTerm: string;
    priceRange: string;
    selectedRisk: keyof typeof RISK_OPTIONS;
    sortOption: string;
  }>({
    searchTerm: "",
    priceRange: t`All`,
    selectedRisk: "ALL",
    sortOption: "0", // Default to lowest price
  });

  const { data: casesData, isLoading } = useQuery({
    queryKey: [BATTLES_QUERY_KEYS.GET_CASES],
    queryFn: getCases,
  });

  const filteredAndSortedCases = useMemo(() => {
    const cases = casesData?.data || [];
    const searchTermLower = filter.searchTerm.toLowerCase();
    const [minPrice, maxPrice] = parsePriceRange(filter.priceRange);

    return cases
      .filter((crate) => {
        const nameMatch = crate.name.toLowerCase().includes(searchTermLower);
        const risk = RISK_OPTIONS[filter.selectedRisk];

        const riskMatch =
          filter.selectedRisk !== "ALL"
            ? crate.volatility >= risk.min && crate.volatility <= risk.max
            : true;

        return (
          nameMatch &&
          riskMatch &&
          crate.price >= minPrice &&
          crate.price <= maxPrice
        );
      })
      .sort((a, b) => applySortOption(a, b, filter.sortOption));
  }, [casesData?.data, filter]);

  const cases = useMemo(() => {
    return filteredAndSortedCases.map((caseItem, index) => {
      const safeCaseName = encodeURIComponent(caseItem.name.toLowerCase());

      const href = `/cases/${safeCaseName}`;

      return (
        <Link
          href={href}
          key={`${caseItem.id}-${index}`}
          className="animate-fade-in-up opacity-0"
          style={{
            animationDelay: `${index * 32}ms`,
          }}
        >
          <CreationCase content={caseItem} haveAmount={false} />
        </Link>
      );
    });
  }, [filteredAndSortedCases]);

  return (
    <div className="main-padding relative w-full">
      <CasesHeader filter={filter} setFilter={setFilter} />

      <div className="mt-6 w-full">
        {isLoading ? (
          <Loader />
        ) : filteredAndSortedCases.length > 0 ? (
          <div className="grid w-full grid-cols-2 gap-3 sm:grid-cols-cases-page">
            {cases}
          </div>
        ) : (
          <div className="flex size-full items-center justify-center py-4">
            <div className="flex flex-col items-center gap-3">
              <div className="text-xl font-semibold text-light-2">
                <Trans id="cases.no_cases_found">No cases found</Trans>
              </div>
              <div className="font-medium text-light-3">
                <Trans id="cases.try_adjusting_filters">
                  Try adjusting your filters
                </Trans>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CasesClient;
