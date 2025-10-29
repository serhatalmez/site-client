"use client";

import { Trans } from "@lingui/react/macro";
import { useQuery } from "@tanstack/react-query";
import Link from "next/link";
import { useMemo, useState } from "react";

import { Loader } from "@/components/loader";
import type { CASE_TAGS } from "@/features/battles/constants";
import { BATTLES_QUERY_KEYS } from "@/features/battles/constants";
import { getCases } from "@/features/battles/domain";
import type { CaseWithSkinsInterface } from "@/features/battles/types";

import { CreationCase } from "../../battles/create/components/creation-case";
import { CasesHeader } from "./case-header";

// price and volatility ranges are handled with sliders now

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
  const [filter, setFilter] = useState({
    searchTerm: "",
    priceRange: [0, 5000] as [number, number],
    volatilityRangePercent: [0, 100] as [number, number],
    selectedTag: "ALL_TAGS",
    sortOption: "0", // Default to lowest price
  });

  const { data: casesData, isLoading } = useQuery({
    queryKey: [BATTLES_QUERY_KEYS.GET_CASES],
    queryFn: getCases,
  });

  const filteredAndSortedCases = useMemo(() => {
    const cases = casesData?.data || [];
    const searchTermLower = filter.searchTerm.toLowerCase();
    const [minPrice, maxPrice] = filter.priceRange;
    const [minVolPct, maxVolPct] = filter.volatilityRangePercent;
    const minVol = Math.max(0, Math.min(1, minVolPct / 100));
    const maxVol = Math.max(0, Math.min(1, maxVolPct / 100));

    return cases
      .filter((crate) => {
        const nameMatch = crate.name.toLowerCase().includes(searchTermLower);
        const tagMatch =
          filter.selectedTag !== "ALL_TAGS"
            ? crate.tags.includes(filter.selectedTag as keyof typeof CASE_TAGS)
            : true;

        return (
          nameMatch &&
          tagMatch &&
          crate.price >= minPrice &&
          crate.price <= maxPrice &&
          crate.volatility >= minVol &&
          crate.volatility <= maxVol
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
          <CreationCase
            content={caseItem}
            haveAmount={false}
            volatility={caseItem.volatility}
          />
        </Link>
      );
    });
  }, [filteredAndSortedCases]);

  return (
    <div className="main-padding relative w-full">
      <CasesHeader filter={filter} setFilter={setFilter} />

      <div className="mt-4 w-full">
        {isLoading ? (
          <Loader />
        ) : filteredAndSortedCases.length > 0 ? (
          <div className="grid w-full grid-cols-2 gap-4 sm:grid-cols-cases-page">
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
