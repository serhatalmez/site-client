"use client";

import { getCases } from "@/features/battles/domain";
import { Header } from "./components/header";
import { CreationCase } from "../battles/create/components/creation-case";
import Link from "next/link";
import { msg } from "@lingui/core/macro";
import { unstable_cache } from "next/cache";
import {
  PRICE_RANGE_OPTIONS,
  RISK_OPTIONS,
  CASE_SORT_OPTIONS,
} from "@/features/battles/constants";

export default async function CasesPage(props: {
  searchParams?: Promise<{
    search?: string;
    price_range?: keyof typeof PRICE_RANGE_OPTIONS;
    sort?: keyof typeof CASE_SORT_OPTIONS;
    risk?: keyof typeof RISK_OPTIONS;
  }>;
}) {
  const data = await unstable_cache(() => getCases(), ["cases"], {
    revalidate: 300,
  })();
  const searchParams = await props.searchParams;

  const filteredAndSortedCases =
    data.data
      ?.filter((caseItem) => {
        // Filter by search query
        if (searchParams?.search) {
          const query = searchParams.search.toLowerCase();
          if (!caseItem.name.toLowerCase().includes(query)) {
            return false;
          }
        }

        // Filter by price range
        if (searchParams?.price_range && searchParams.price_range !== "ALL") {
          const priceRange = searchParams.price_range;
          const price = caseItem.price;
          const rangeOption =
            PRICE_RANGE_OPTIONS[priceRange as keyof typeof PRICE_RANGE_OPTIONS];

          if (rangeOption && !rangeOption.filterFn(price)) {
            return false;
          }
        }

        // Filter by risk
        if (searchParams?.risk && searchParams.risk !== "ALL") {
          const riskOption =
            RISK_OPTIONS[searchParams.risk as keyof typeof RISK_OPTIONS];
          if (riskOption) {
            const riskLevel = caseItem.volatility;
            if (
              riskLevel <
                (riskOption.additionalData?.min ?? Number.NEGATIVE_INFINITY) ||
              riskLevel >
                (riskOption.additionalData?.max ?? Number.POSITIVE_INFINITY)
            ) {
              return false;
            }
          }
        }

        return true;
      })
      .sort((a, b) => {
        // Sort cases based on selected sort option
        const sortKey = searchParams?.sort || "PRICE_ASC";
        const sortOption =
          CASE_SORT_OPTIONS[
            sortKey.toUpperCase() as keyof typeof CASE_SORT_OPTIONS
          ];

        if (sortOption && sortOption.sortFn) {
          return sortOption.sortFn(a.price, b.price);
        }

        return 0;
      }) || [];

  return (
    <div className="relative min-h-screen w-full">
      <Header />

      <div className="mt-4 w-full">
        {filteredAndSortedCases.length > 0 ? (
          <div className="grid w-full grid-cols-2 gap-2 sm:grid-cols-cases-page">
            {filteredAndSortedCases.map((_case, index) => (
              <Link
                href={`/cs2-cases/${_case.slug.toLowerCase()}`}
                key={`${_case.id}-${index}-${filteredAndSortedCases.length}`}
                className="animate-fade-in-up opacity-0"
                style={{
                  animationDelay: `${index * 32}ms`,
                }}
              >
                <CreationCase content={_case} haveAmount={false} />
              </Link>
            ))}
          </div>
        ) : (
          <div className="flex size-full items-center justify-center py-4">
            <div className="flex flex-col items-center gap-4">
              <div className="text-xl font-semibold text-light-2">
                {msg`No cases found`.message}
              </div>
              <div className="font-medium text-light-3">
                {msg`Try adjusting your filters`.message}
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
